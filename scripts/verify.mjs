// Verifies the kit as an agency uses it:
//
// - the released site package tool, checked against its published digest, finds every package here valid;
// - every relative link in the kit's Markdown names a file inside the kit;
// - the Claude Code start's watcher checks a package, serves its preview, reports a change that breaks it by file
//   while the preview keeps the last valid version, and reports it valid again once fixed.
//
//   node scripts/verify.mjs [--browser] [--jar PATH | --tool PATH]
//
// --browser runs the accessibility check as well, installing its Node modules and Chromium first, as the tool says
// to. --tool runs a native executable of the tool instead of the jar, which then needs no Java. Without either, the
// jar comes from the kit's latest release. Needs Node.js 26, and Java 25 or later for the jar; nothing else.
import {spawn, spawnSync} from "node:child_process";
import {createHash} from "node:crypto";
import {cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync} from "node:fs";
import {createServer} from "node:net";
import {tmpdir} from "node:os";
import {dirname, join, relative, resolve} from "node:path";
import {fileURLToPath} from "node:url";

const kit = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const browser = args.includes("--browser");
const named = args.indexOf("--jar") >= 0 ? resolve(args[args.indexOf("--jar") + 1]) : null;
const executable = args.indexOf("--tool") >= 0 ? resolve(args[args.indexOf("--tool") + 1]) : null;
const RELEASE = "https://github.com/snaphop/snaphop-jobrobot-starter-kit/releases/latest/download/";
const GALLERY = JSON.parse(readFileSync(join(kit, "gallery/catalogue.json"), "utf8")).packages.map(p => `gallery/${p.id}`);
const PACKAGES = ["starter", "examples/northbeam", "examples/fieldnote", ...GALLERY];
const work = mkdtempSync(join(tmpdir(), "kit-verify-"));
let failures = 0;

function fail(message) {
  console.error(`FAIL ${message}`);
  failures++;
}

function pass(message) {
  console.log(`ok   ${message}`);
}

/** The jar named, or the latest release's, refused unless it matches the digest published beside it. */
async function jar() {
  if (executable) return executable;
  if (named) return named;
  const [bytes, digest] = await Promise.all(["site-package-tool.jar", "site-package-tool.jar.sha256"].map(async name => {
    const response = await fetch(RELEASE + name);
    if (!response.ok) throw new Error(`could not download ${name}: HTTP ${response.status}`);
    return Buffer.from(await response.arrayBuffer());
  }));
  const expected = digest.toString("utf8").trim().split(/\s+/)[0];
  const actual = createHash("sha256").update(bytes).digest("hex");
  if (expected !== actual) throw new Error(`site-package-tool.jar is ${actual}, but its .sha256 says ${expected}`);
  const path = join(work, "site-package-tool.jar");
  writeFileSync(path, bytes);
  pass(`site-package-tool.jar matches its published digest ${actual.slice(0, 12)}…`);
  return path;
}

/** The command that runs the tool at path: the executable itself, or the jar on Java. */
function command(path) {
  return path === executable ? [path] : ["java", "-jar", path];
}

function tool(path, ...rest) {
  const [program, ...first] = command(path);
  const result = spawnSync(program, [...first, ...rest], {encoding: "utf8"});
  if (result.error) throw new Error(`${program} could not be started: ${result.error.message}`);
  return result;
}

function markdown(folder) {
  const found = [];
  for (const entry of readdirSync(folder, {withFileTypes: true})) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const path = join(folder, entry.name);
    if (entry.isDirectory()) found.push(...markdown(path));
    else if (entry.name.endsWith(".md")) found.push(path);
  }
  return found;
}

function links() {
  let checked = 0;
  for (const page of markdown(kit)) {
    for (const [, target] of readFileSync(page, "utf8").matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue;
      checked++;
      const resolved = resolve(dirname(page), decodeURIComponent(target));
      const inside = !relative(kit, resolved).startsWith("..");
      let exists = false;
      try {
        readdirSync(resolved);
        exists = true;
      } catch {
        try {
          readFileSync(resolved);
          exists = true;
        } catch {
          exists = false;
        }
      }
      if (!inside || !exists) fail(`${relative(kit, page)} links to ${target}, which is not in the kit`);
    }
  }
  pass(`${checked} relative links in the Markdown checked`);
}

/** Runs the tool once so it unpacks its checker, then installs what it says the checker needs. */
function installGate(path) {
  const first = tool(path, "check", join(kit, "starter"), "--json");
  const report = JSON.parse(first.stdout);
  if (report.accessibility) return;
  const install = /cd (.+?) && npm ci && npx playwright install --no-remove chromium/.exec(report.accessibilityNotRun ?? "");
  if (!install) throw new Error(`the accessibility check did not run, and said no install command: ${first.stdout}`);
  // On a CI runner Playwright also installs the system libraries Chromium needs; on a person's machine that is theirs.
  // --no-remove, as the tool says: an install otherwise deletes browsers other Playwright installations still use.
  const chromium = ["npx", "playwright", "install", ...(process.env.CI ? ["--with-deps"] : []), "--no-remove", "chromium"];
  for (const command of [["npm", "ci"], chromium]) {
    const result = spawnSync(command[0], command.slice(1), {cwd: install[1], stdio: "inherit", shell: process.platform === "win32"});
    if (result.status !== 0) throw new Error(`${command.join(" ")} failed in ${install[1]}`);
  }
}

function packages(path) {
  for (const name of PACKAGES) {
    const result = tool(path, "check", join(kit, name), "--json", ...(browser ? [] : ["--no-browser"]));
    let report = null;
    try {
      report = JSON.parse(result.stdout);
    } catch {
      report = null;
    }
    if (result.status !== 0 || !report?.passed) {
      fail(`${name} does not pass check (exit ${result.status}):\n${result.stdout}${result.stderr}`);
      continue;
    }
    const gate = report.accessibility ? "and the accessibility check" : "with the accessibility check skipped";
    pass(`${name} passes check ${gate}${report.needs?.length ? `, with ${report.needs.length} needs line(s)` : ""}`);
  }
}

function freePort() {
  return new Promise((done, failed) => {
    const server = createServer().listen(0, "127.0.0.1", () => {
      const {port} = server.address();
      server.close(() => done(port));
    }).on("error", failed);
  });
}

async function until(test, what, output) {
  const deadline = Date.now() + 90_000;
  while (Date.now() < deadline) {
    if (await test()) return;
    await new Promise(next => setTimeout(next, 250));
  }
  throw new Error(`timed out waiting for ${what}; the watcher said:\n${output()}`);
}

async function status(port) {
  try {
    return (await fetch(`http://127.0.0.1:${port}/`)).status;
  } catch {
    return 0;
  }
}

/** Stops the watcher and the preview it started; Windows has no signal the watcher could pass on, so the tree goes. */
async function stop(child) {
  if (child.exitCode !== null) return;
  const exited = new Promise(done => child.once("exit", done));
  if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"]);
  else child.kill("SIGTERM");
  await Promise.race([exited, new Promise(done => setTimeout(done, 10_000))]);
}

async function watcher(path) {
  const folder = join(work, "package");
  cpSync(join(kit, "starter"), folder, {recursive: true});
  const port = await freePort();
  const child = spawn(process.execPath, [join(kit, "start/claude-code/dev.mjs"), folder,
    path === executable ? "--tool" : "--jar", path,
    "--port", String(port), "--company", "Example Health"], {stdio: ["ignore", "pipe", "pipe"]});
  let said = "";
  child.stdout.on("data", chunk => said += chunk);
  child.stderr.on("data", chunk => said += chunk);
  const output = () => said;
  try {
    await until(() => /preview: http/.test(said), "the watcher to start the preview", output);
    await until(async () => await status(port) === 200, "the preview to answer", output);

    const layout = join(folder, "layout.html");
    const valid = readFileSync(layout, "utf8");
    let from = said.length;
    writeFileSync(layout, valid.replace("{{content}}", ""));
    await until(() => /\] problems/.test(said.slice(from)), "the watcher to report the broken layout", output);
    if (!/layout\.html/.test(said.slice(from))) fail(`the watcher's report does not name layout.html:\n${said.slice(from)}`);
    if (await status(port) !== 200) fail("the preview stopped serving the last valid version while the layout was broken");

    from = said.length;
    writeFileSync(layout, valid);
    await until(() => /\] valid/.test(said.slice(from)), "the watcher to report the package valid again", output);
    pass("the watcher checks each change, keeps the last valid preview, and recovers");
  } finally {
    await stop(child);
  }
}

try {
  links();
  const path = await jar();
  console.log(tool(path, "version").stdout.trim());
  if (browser) installGate(path);
  packages(path);
  await watcher(path);
} catch (error) {
  fail(error.message);
} finally {
  rmSync(work, {recursive: true, force: true, maxRetries: 5});
}
console.log(failures === 0 ? "the kit verifies" : `${failures} failure(s)`);
process.exit(failures === 0 ? 0 : 1);
