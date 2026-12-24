// Publishes a checked Windows build as its own GitHub release. It never deletes or replaces anything:
// a failed attempt leaves its own draft for review, and a retry uses a tag of its own.
import * as NodeCrypto from "node:crypto";
import * as NodeFS from "node:fs";
import * as NodePath from "node:path";
import * as NodeURL from "node:url";

const TAG_PREFIX = "arabic-windows-v";
const INSTALLER = "T3-Code-Arabic-Windows-x64.exe";
const ASSETS = [INSTALLER, "SHA256SUMS.txt", "metadata.json"];

export const releaseTag = (version, attempt) =>
  `${TAG_PREFIX}${version}${attempt > 1 ? `-r${attempt}` : ""}`;

/** The workflow run that built a release; later runs have higher numbers. */
export function buildNumber(tag) {
  const match = /^arabic-windows-v.*-preview\.\d{8}\.(\d+)(?:-r\d+)?$/.exec(tag);
  return match ? Number(match[1]) : undefined;
}

const sha256 = (file) =>
  new Promise((resolve, reject) => {
    const hash = NodeCrypto.createHash("sha256");
    NodeFS.createReadStream(file)
      .on("error", reject)
      .on("data", (chunk) => hash.update(chunk))
      .on("end", () => resolve(hash.digest("hex")));
  });

export function renderNotes(metadata, repository) {
  return `<div dir="rtl">

نسخة ويندوز كاملة من \`T3 Code\` بواجهة عربية، لأجهزة \`x64\`.

> [!WARNING]
> تعريب مجتمعي **غير رسمي** لا يتبنّاه فريق المشروع الأصلي، والمثبّت **غير موقّع رقميًا**. قد يعرض ويندوز تحذير \`SmartScreen\` لأن الناشر غير معروف.
>
> **يحل محل \`T3 Code\` الرسمي** المثبّت في حسابك، **ويستخدم بياناته نفسها**. خذ نسخة احتياطية من مجلد \`.t3\` أولًا. لا يحدّث نفسه، ولا يتضمن خدمة \`T3 Connect\`.

| البند | القيمة |
|---|---|
| رقم النسخة | \`${metadata.version}\` |
| التزام التعريب | \`${metadata.commit}\` |
| التزام المشروع الأصلي | \`${metadata.upstreamCommit}\` |
| بصمة \`SHA256\` | \`${metadata.sha256}\` |

**ما فُحص آليًا:** اكتمال الترجمة، ثم التثبيت على جهاز ويندوز سحابي، وفتح التطبيق بالعربية من اليمين إلى اليسار، وفتح محادثة، ثم إزالته. [سجل الفحص](${metadata.buildRun}).

[طريقة التثبيت والرجوع إلى النسخة السابقة](https://github.com/${repository}#readme)

</div>
`;
}

export async function publish({ directory, repository, token, apiUrl, attempt, date, log }) {
  const metadata = JSON.parse(
    NodeFS.readFileSync(NodePath.join(directory, "metadata.json"), "utf8"),
  );
  const hashes = new Map();
  for (const name of ASSETS) hashes.set(name, await sha256(NodePath.join(directory, name)));
  if (hashes.get(INSTALLER) !== metadata.sha256)
    throw new Error("The installer does not match the checksum of the build that was checked.");
  if (metadata.signature !== "NotSigned")
    throw new Error(`The notes say the installer is unsigned, but it is ${metadata.signature}.`);

  const request = async (
    method,
    url,
    { body, type = "application/json", allow404 = false } = {},
  ) => {
    const response = await fetch(
      url.startsWith("http") ? url : `${apiUrl}/repos/${repository}${url}`,
      {
        method,
        body,
        headers: {
          accept: "application/vnd.github+json",
          authorization: `Bearer ${token}`,
          ...(body === undefined ? {} : { "content-type": type }),
        },
      },
    );
    if (allow404 && response.status === 404) return undefined;
    if (!response.ok)
      throw new Error(`${method} ${url} returned ${response.status}: ${await response.text()}`);
    return response.json();
  };
  const listReleases = async () => {
    const releases = [];
    for (let page = 1; ; page++) {
      const batch = await request("GET", `/releases?per_page=100&page=${page}`);
      releases.push(...batch);
      if (batch.length < 100) return releases;
    }
  };

  const baseTag = releaseTag(metadata.version, 1);
  const tag = releaseTag(metadata.version, attempt);
  /** Returns the release this build already has, and throws where publishing would be wrong. */
  const findPublished = async () => {
    const published = (await listReleases()).filter((release) => !release.draft);
    const same = published.find(
      ({ tag_name }) => tag_name === baseTag || tag_name.startsWith(`${baseTag}-r`),
    );
    if (same) {
      const installer = same.assets.find(({ name }) => name === INSTALLER);
      if (installer?.digest === `sha256:${metadata.sha256}`) return same;
      throw new Error(
        `${same.tag_name} is already published with another installer. Left as it is.`,
      );
    }
    const newer = published.find(({ tag_name }) => buildNumber(tag_name) > buildNumber(tag));
    if (newer) throw new Error(`${newer.tag_name} is newer than this build and stays the latest.`);
    return undefined;
  };

  const existing = await findPublished();
  if (existing) {
    log(`${existing.tag_name} already has this exact installer. Nothing to do.`);
    return { status: "already-published", id: existing.id };
  }
  const taken = (await listReleases()).find(({ tag_name }) => tag_name === tag);
  if (taken) throw new Error(`Release ${taken.id} already uses ${tag}. Left as it is; review it.`);
  if (await request("GET", `/git/ref/tags/${tag}`, { allow404: true }))
    throw new Error(`The git tag ${tag} already exists without a release. Review it first.`);

  const draft = await request("POST", "/releases", {
    body: JSON.stringify({
      tag_name: tag,
      target_commitish: metadata.commit,
      // The README badge finds this title by its first words and shows the day the release went public.
      name: `نسخة ويندوز ${date} (${metadata.version})`,
      body: renderNotes(metadata, repository),
      draft: true,
      make_latest: "false",
    }),
  });
  try {
    if (draft.draft !== true || draft.tag_name !== tag)
      throw new Error("GitHub did not create the draft that was asked for.");
    const uploadUrl = draft.upload_url.replace(/\{.*$/, "");
    for (const name of ASSETS)
      await request("POST", `${uploadUrl}?name=${encodeURIComponent(name)}`, {
        body: await NodeFS.openAsBlob(NodePath.join(directory, name)),
        type: "application/octet-stream",
      });

    const ready = await request("GET", `/releases/${draft.id}`);
    if (ready.draft !== true || ready.tag_name !== tag)
      throw new Error("The draft changed while its files were uploading.");
    for (const name of ASSETS) {
      const asset = ready.assets.find((candidate) => candidate.name === name);
      if (asset?.state !== "uploaded" || asset.digest !== `sha256:${hashes.get(name)}`)
        throw new Error(`${name} did not arrive intact.`);
    }
    // Another run may have published while this one uploaded.
    if (await findPublished()) throw new Error("This build was published by another attempt.");

    const release = await request("PATCH", `/releases/${draft.id}`, {
      body: JSON.stringify({ draft: false, make_latest: "true" }),
    });
    if (release.draft !== false) throw new Error("GitHub kept the release a draft.");
    log(`Published ${release.html_url}`);
    return { status: "published", id: draft.id };
  } catch (error) {
    // Read back what happened, since a lost reply can hide a release that did go public.
    const state = await request("GET", `/releases/${draft.id}`).catch(() => undefined);
    log(
      state?.draft === false
        ? `Release ${draft.id} (${tag}) is public even though this step failed.`
        : `Release ${draft.id} (${tag}) was left as a draft for review. Nothing was deleted.`,
    );
    throw error;
  }
}

if (process.argv[1] && NodeURL.pathToFileURL(process.argv[1]).href === import.meta.url) {
  await publish({
    directory: process.argv[2],
    repository: process.env.GITHUB_REPOSITORY,
    token: process.env.GH_TOKEN,
    apiUrl: process.env.GITHUB_API_URL,
    attempt: Number(process.env.GITHUB_RUN_ATTEMPT),
    date: new Date().toISOString().slice(0, 10),
    log: console.log,
  });
}
