import * as NodeAssert from "node:assert/strict";
import * as NodeCrypto from "node:crypto";
import * as NodeFS from "node:fs";
import * as NodeHttp from "node:http";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import * as NodeTest from "node:test";
import { publish, releaseTag } from "./publish-windows-release.mjs";

const VERSION = "0.1.18-preview.20261224.5";
const TAG = releaseTag(VERSION, 1);
const EXE = "T3-Code-Arabic-Windows-x64.exe";
const digest = (bytes) => NodeCrypto.createHash("sha256").update(bytes).digest("hex");
const SHA = digest("installer");

const release = (id, tag, { draft = false, sha = SHA } = {}) => ({
  id,
  tag_name: tag,
  draft,
  assets: [{ name: EXE, state: "uploaded", digest: `sha256:${sha}` }],
});

/** A local stand-in for the GitHub API. `fail` may return a status to answer a request with. */
async function run({
  releases = [],
  tags = [],
  fail = () => undefined,
  attempt = 1,
  metadata,
} = {}) {
  const directory = NodeFS.mkdtempSync(NodePath.join(NodeOS.tmpdir(), "arabic-publish-"));
  NodeFS.writeFileSync(NodePath.join(directory, EXE), "installer");
  NodeFS.writeFileSync(NodePath.join(directory, "SHA256SUMS.txt"), `${SHA}  ${EXE}\n`);
  NodeFS.writeFileSync(
    NodePath.join(directory, "metadata.json"),
    JSON.stringify({
      version: VERSION,
      sha256: SHA,
      signature: "NotSigned",
      commit: "c",
      ...metadata,
    }),
  );
  const store = structuredClone(releases);
  const calls = [];
  const log = [];
  let nextId = 900;
  const server = NodeHttp.createServer(async (request, response) => {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const body = Buffer.concat(chunks);
    const url = new URL(request.url, "http://local");
    const path = url.pathname.replace("/repos/o/r", "");
    const call = { method: request.method, path, name: url.searchParams.get("name") };
    calls.push(call);
    const send = (status, value) => {
      response.writeHead(status, { "content-type": "application/json" });
      response.end(JSON.stringify(value));
    };
    const failure = fail(call, store);
    if (failure) return send(failure, { message: "simulated" });
    const id = Number(/^\/(?:releases|upload)\/(\d+)/.exec(path)?.[1]);
    const found = store.find((candidate) => candidate.id === id);
    if (request.method === "GET" && path === "/releases")
      return send(200, url.searchParams.get("page") === "1" ? store : []);
    if (request.method === "GET" && path.startsWith("/git/ref/tags/"))
      return tags.includes(path.slice(14)) ? send(200, {}) : send(404, {});
    if (request.method === "POST" && path === "/releases") {
      const created = { ...JSON.parse(body), id: nextId++, assets: [] };
      created.upload_url = `http://127.0.0.1:${server.address().port}/upload/${created.id}{?name,label}`;
      store.push(created);
      return send(201, created);
    }
    if (request.method === "POST" && path.startsWith("/upload/")) {
      found.assets.push({ name: call.name, state: "uploaded", digest: `sha256:${digest(body)}` });
      return send(201, {});
    }
    if (request.method === "GET" && found) return send(200, found);
    if (request.method === "PATCH" && found)
      return send(200, Object.assign(found, JSON.parse(body)));
    return send(500, { message: `unexpected ${request.method} ${path}` });
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  let result;
  let error;
  try {
    result = await publish({
      directory,
      repository: "o/r",
      token: "none",
      apiUrl: `http://127.0.0.1:${server.address().port}`,
      attempt,
      date: "2026-12-24",
      log: (line) => log.push(line),
    });
  } catch (cause) {
    error = cause;
  } finally {
    server.close();
    NodeFS.rmSync(directory, { recursive: true });
  }
  // Holds in every scenario: nothing is deleted, and no release that existed before is written to.
  NodeAssert.ok(calls.every(({ method }) => method !== "DELETE"));
  for (const before of releases)
    NodeAssert.deepEqual(
      store.find(({ id }) => id === before.id),
      before,
    );
  const created = store.filter(({ id }) => id >= 900);
  return { result, error, created, calls, log: log.join("\n") };
}

NodeTest.test("publishes a verified draft and makes it the latest", async () => {
  const old = release(1, "arabic-windows-v0.1.17-preview.20261217.4", { sha: "old" });
  const { result, created, error } = await run({ releases: [old] });
  NodeAssert.equal(error, undefined);
  NodeAssert.equal(result.status, "published");
  NodeAssert.equal(created[0].tag_name, TAG);
  NodeAssert.equal(created[0].draft, false);
  NodeAssert.equal(created[0].make_latest, "true");
  NodeAssert.match(created[0].name, /^نسخة ويندوز 2026-12-24 /);
});

NodeTest.test("a rerun after success changes nothing", async () => {
  for (const [tag, attempt] of [
    [TAG, 1],
    [TAG, 2],
    [`${TAG}-r2`, 3],
  ]) {
    const { result, created } = await run({ releases: [release(1, tag)], attempt });
    NodeAssert.equal(result.status, "already-published");
    NodeAssert.deepEqual(created, []);
  }
});

NodeTest.test("refuses without creating anything", async () => {
  const cases = [
    [{ releases: [release(1, TAG, { sha: "other" })] }, /already published with another installer/],
    [{ releases: [release(1, TAG, { draft: true })] }, /already uses/],
    [{ tags: [TAG] }, /already exists without a release/],
    [
      { releases: [release(1, "arabic-windows-v0.1.19-preview.20261231.6", { sha: "new" })] },
      /is newer than this build/,
    ],
    [{ metadata: { signature: "Valid" } }, /unsigned/],
    [{ metadata: { sha256: "tampered" } }, /does not match/],
    [{ fail: ({ method }) => (method === "GET" ? 502 : undefined) }, /502/],
    [
      { fail: ({ path, method }) => (method === "POST" && path === "/releases" ? 422 : undefined) },
      /422/,
    ],
  ];
  for (const [scenario, message] of cases) {
    const { error, created } = await run(scenario);
    NodeAssert.match(error?.message ?? "", message);
    NodeAssert.deepEqual(created, []);
  }
});

NodeTest.test("a failure after the draft leaves it unpublished", async () => {
  const cases = [
    ({ path }) => (path.startsWith("/upload/") ? 500 : undefined),
    ({ method }) => (method === "PATCH" ? 500 : undefined),
    // The upload is accepted, but GitHub reports other bytes.
    ({ method, path }, store) => {
      const draft = store.find(({ id }) => id === 900);
      if (method === "GET" && path === "/releases/900") draft.assets[0].digest = "sha256:broken";
      return undefined;
    },
    // Another attempt publishes this build during the upload.
    ({ name }, store) => {
      if (name === "metadata.json") store.push(release(500, `${TAG}-r7`));
      return undefined;
    },
  ];
  for (const fail of cases) {
    const { error, created, log } = await run({ fail });
    NodeAssert.ok(error);
    NodeAssert.equal(created[0].draft, true);
    NodeAssert.match(log, /left as a draft for review/);
  }
});

NodeTest.test(
  "a retry publishes under its own tag beside the draft of the failed attempt",
  async () => {
    const { result, created } = await run({
      releases: [release(1, TAG, { draft: true })],
      attempt: 2,
    });
    NodeAssert.equal(result.status, "published");
    NodeAssert.equal(created[0].tag_name, `${TAG}-r2`);
  },
);

NodeTest.test("says so when the release went public but the reply was lost", async () => {
  const { error, log } = await run({
    fail: ({ method, path }, store) => {
      if (method !== "PATCH") return undefined;
      store.find(({ id }) => path === `/releases/${id}`).draft = false;
      return 502;
    },
  });
  NodeAssert.ok(error);
  NodeAssert.match(log, /is public even though this step failed/);
});
