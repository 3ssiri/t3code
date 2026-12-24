// Installs the Windows build silently, opens it in Arabic against a seeded T3 home, and uninstalls it.
// Runs only on a throwaway CI machine: it replaces any T3 Code installed for the current user.
import * as NodeChildProcess from "node:child_process";
import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import * as NodeTimersPromises from "node:timers/promises";
import * as NodeUtil from "node:util";
import { chromium } from "playwright-core";

// Both come from the fixture that upstream's scripts/smoke-desktop-app.ts opens.
const THREAD_TITLE = "Release launch check";
const THREAD_MESSAGE = "The release opens and shows this thread.";
const STEP_TIMEOUT_MS = 120_000;

const { values } = NodeUtil.parseArgs({
  options: {
    installer: { type: "string" },
    fixture: { type: "string" },
    "output-dir": { type: "string" },
  },
});
if (!values.installer || !values.fixture || !values["output-dir"])
  throw new Error("usage: --installer <exe> --fixture <statev2.sqlite> --output-dir <dir>");
if (!process.env.LOCALAPPDATA || process.env.GITHUB_ACTIONS !== "true")
  throw new Error("This check replaces the installed app, so it runs only on a Windows CI runner.");

const outputDir = NodePath.resolve(values["output-dir"]);
NodeFS.mkdirSync(outputDir, { recursive: true });
const installDir = NodePath.join(process.env.LOCALAPPDATA, "Programs", "t3code");
const t3Home = NodeFS.mkdtempSync(NodePath.join(NodeOS.tmpdir(), "t3-arabic-smoke-"));
const userdata = NodePath.join(t3Home, "userdata");

const check = (condition, message) => {
  if (!condition) throw new Error(message);
  console.log(`ok: ${message}`);
};

const runSilently = (file) => {
  const result = NodeChildProcess.spawnSync(file, ["/S"], { stdio: "inherit", timeout: 300_000 });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${NodePath.basename(file)} exited ${result.status}.`);
};

const waitUntil = async (condition, message) => {
  const deadline = Date.now() + STEP_TIMEOUT_MS;
  while (!condition()) {
    if (Date.now() > deadline) throw new Error(`Timed out: ${message}`);
    await NodeTimersPromises.setTimeout(500);
  }
  console.log(`ok: ${message}`);
};

const waitForDevTools = (child) =>
  new Promise((resolve, reject) => {
    let output = "";
    const timer = setTimeout(
      () => reject(new Error("DevTools did not open in time.")),
      STEP_TIMEOUT_MS,
    );
    child.stderr.on("data", (chunk) => {
      process.stderr.write(chunk);
      output += chunk.toString();
      const match = /DevTools listening on (ws:\/\/\S+)/.exec(output);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
    child.once("error", reject);
    child.once("exit", (code) => reject(new Error(`The app exited early (code ${code}).`)));
  });

const appExecutable = () => {
  if (!NodeFS.existsSync(installDir)) return undefined;
  const name = NodeFS.readdirSync(installDir).find((file) => /^T3 Code.*\.exe$/.test(file));
  return name && NodePath.join(installDir, name);
};
const uninstaller = () =>
  NodeFS.readdirSync(installDir).find((file) => /^Uninstall T3 Code.*\.exe$/.test(file));

let child;
let browser;
let page;
try {
  runSilently(NodePath.resolve(values.installer));
  check(appExecutable() !== undefined, "the installer put the app in the user's Programs folder");
  check(uninstaller() !== undefined, "the installer wrote an uninstaller");
  check(
    !NodeFS.existsSync(NodePath.join(installDir, "resources", "app-update.yml")),
    "the app has no update feed",
  );

  NodeFS.mkdirSync(userdata, { recursive: true });
  NodeFS.copyFileSync(values.fixture, NodePath.join(userdata, "statev2.sqlite"));
  NodeFS.writeFileSync(
    NodePath.join(userdata, "client-settings.json"),
    JSON.stringify({ language: "ar" }),
  );
  child = NodeChildProcess.spawn(appExecutable(), ["--remote-debugging-port=0"], {
    stdio: ["ignore", "inherit", "pipe"],
    env: {
      ...process.env,
      T3CODE_HOME: t3Home,
      T3CODE_TELEMETRY_ENABLED: "false",
      T3CODE_DISABLE_AUTO_UPDATE: "true",
    },
  });
  browser = await chromium.connectOverCDP(await waitForDevTools(child), {
    timeout: STEP_TIMEOUT_MS,
  });
  const context = browser.contexts()[0];
  page = context.pages()[0] ?? (await context.waitForEvent("page", { timeout: STEP_TIMEOUT_MS }));
  page.setDefaultTimeout(STEP_TIMEOUT_MS);

  await page.locator('html[lang="ar"][dir="rtl"]').waitFor({ state: "attached" });
  console.log("ok: the page is Arabic and right to left");
  const thread = page.locator("li[data-thread-item]", { hasText: THREAD_TITLE });
  await thread.waitFor();
  const layout = await thread.evaluate((element) => {
    const { left, width } = element.getBoundingClientRect();
    return { center: left + width / 2, viewport: window.innerWidth };
  });
  check(layout.center > layout.viewport / 2, "the thread list is on the right");
  await thread.click();
  await page.getByText(THREAD_MESSAGE).waitFor();
  console.log("ok: the seeded thread opened");
  const text = await page.locator("body").innerText();
  check(/[\u0621-\u064a]{3}/.test(text), "the interface shows Arabic text");
  check(!/[\u0660-\u0669\u06f0-\u06f9]/.test(text), "digits are 0-9");
  await page.screenshot({ path: NodePath.join(outputDir, "arabic-app.png") });
} catch (error) {
  await page?.screenshot({ path: NodePath.join(outputDir, "failure.png") }).catch(() => {});
  const logs = NodePath.join(userdata, "logs");
  if (NodeFS.existsSync(logs))
    NodeFS.cpSync(logs, NodePath.join(outputDir, "logs"), { recursive: true });
  throw error;
} finally {
  await browser?.close().catch(() => {});
  // The server and helpers are child processes, and a running one blocks the uninstaller.
  if (child?.pid !== undefined)
    NodeChildProcess.spawnSync("taskkill", ["/PID", String(child.pid), "/T", "/F"]);
}

// The uninstaller copies itself to a temp folder and returns before that copy finishes.
runSilently(NodePath.join(installDir, uninstaller()));
await waitUntil(() => appExecutable() === undefined, "the uninstaller removed the app");
