// Watches a site package while it is designed: on every change it runs the site package tool's check and, while the
// package is valid, restarts the tool's preview so that it serves the current files. The preview reads a package once,
// when it starts, which is why it is restarted rather than left running.
//
//   node dev.mjs [PACKAGE] [--port N] [--tool PATH | --jar PATH] [--company NAME]
//
// PACKAGE defaults to package and the port to 8765. The tool is the site package tool's executable for this system,
// site-package (site-package.exe on Windows) beside this file, or the one --tool names; failing that, the jar,
// site-package-tool.jar beside this file or the one --jar names, which needs Java 25 or later. --company is the
// employer's name on the generated pages the preview draws, "Example Company" unless given. Needs Node 26. Nothing
// here talks to Job Robot: uploading is a separate step.
import {spawn, spawnSync} from "node:child_process";
import {existsSync, statSync, watch} from "node:fs";
import {dirname, join, resolve} from "node:path";
import {fileURLToPath} from "node:url";

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const at = args.indexOf(name);
  if (at < 0) return fallback;
  const value = args[at + 1];
  args.splice(at, 2);
  return value;
};
const here = dirname(fileURLToPath(import.meta.url));
const port = option("--port", "8765");
const namedTool = option("--tool", null);
const namedJar = option("--jar", null);
const executable = join(here, process.platform === "win32" ? "site-package.exe" : "site-package");
// The command that runs the tool: its executable when there is one, else the jar on Java.
const tool = namedTool ? [resolve(namedTool)]
    : !namedJar && existsSync(executable) ? [executable]
    : ["java", "-jar", resolve(namedJar ?? join(here, "site-package-tool.jar"))];
const company = option("--company", null);
const named = company ? ["--company", company] : [];
const folder = resolve(args[0] ?? "package");

if (!/^[0-9]{1,5}$/.test(port)) fail(`--port is a number, not ${port}`);
if (!existsSync(tool.at(-1))) {
  fail(`${tool.at(-1)} is not here: download the site package tool for your system from the starter kit's latest release`);
}
if (!existsSync(folder) || !statSync(folder).isDirectory()) fail(`${folder} is not a folder`);

let preview = null;
let timer = null;
let running = false;
let again = false;

function fail(message) {
  console.error(`dev: ${message}`);
  process.exit(2);
}

function stamp() {
  return new Date().toTimeString().slice(0, 8);
}

/** The check, as the upload runs it, without the browser half; true when the package is valid. */
function check() {
  const result = spawnSync(tool[0], [...tool.slice(1), "check", folder, "--no-browser", ...named], {encoding: "utf8"});
  if (result.error) fail(`${tool[0]} could not be started: ${result.error.message}`);
  const lines = `${result.stdout}${result.stderr}`.split("\n")
      .filter(line => line.trim() && !line.startsWith("accessibility: skipped"));
  console.log(`\n[${stamp()}] ${result.status === 0 ? "valid" : "problems"}`);
  for (const line of lines) console.log(`  ${line}`);
  return result.status === 0;
}

/** Stops the running preview, if any, and waits until its port is free. */
function stop() {
  return new Promise(done => {
    if (!preview || preview.exitCode !== null) return done();
    preview.once("exit", () => done());
    preview.kill();
  });
}

async function restart() {
  await stop();
  preview = spawn(tool[0], [...tool.slice(1), "preview", folder, "--port", port, ...named],
      {stdio: ["ignore", "pipe", "pipe"]});
  let announced = false;
  preview.stdout.on("data", chunk => {
    if (!announced) {
      announced = true;
      console.log(`  preview: http://127.0.0.1:${port}/  (reload the page to see this version)`);
    }
    if (/error|refused|cannot/i.test(String(chunk))) process.stdout.write(String(chunk));
  });
  preview.stderr.on("data", chunk => process.stderr.write(chunk));
}

async function run() {
  if (running) {
    again = true;
    return;
  }
  running = true;
  do {
    again = false;
    if (check()) await restart();
    else console.log("  the preview keeps the last valid version until these are fixed");
  } while (again);
  running = false;
}

watch(folder, {recursive: true}, (event, name) => {
  // Editors write temporary and hidden files beside the ones they save; none of them belongs in a package.
  if (name && /(^|[\\/])\.|~$|\.swp$/.test(name)) return;
  clearTimeout(timer);
  timer = setTimeout(run, 300);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, async () => {
    await stop();
    process.exit(0);
  });
}

console.log(`dev: watching ${folder}; Ctrl-C to stop`);
run();
