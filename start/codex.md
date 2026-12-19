# Start in Codex or another CLI coding agent

How to build an employer's career site in **Codex** (or another CLI coding agent that reads `AGENTS.md`, such as
Cursor, Gemini CLI or OpenCode), check every change offline, and upload it to Job Robot from the same terminal. The
rules the package is checked against are all in [`BRIEF.md`](../BRIEF.md).

## What you need

- **The site package tool for your system**, `site-package` (`site-package.exe` on Windows), from the kit's latest
  release, checked against its `SHA256SUMS`; the kit's README says how, and how to allow it on a Mac. It needs no
  Java. If you would rather use Java 25 or later, `site-package-tool.jar` from the same release does the same.
- **Node.js 26**, for the watcher (`dev.mjs`), the accessibility check and the preview. The first time the tool needs
  Chromium it prints the one command that installs it.
- To upload: the employer's workspace ID, the site's slug, and a **Designer** key from an owner or admin of the
  employer's workspace (see below).

## Set up the project

1. Make a folder for the site, and copy into it:
   - [`BRIEF.md`](../BRIEF.md);
   - [`starter/`](../starter/) **or** any theme folder from [`gallery/`](../gallery/) (for example `gallery/horizon/`),
     renamed `package/`: starting from a gallery theme gives you a styled `job.html`, `body[data-apply-embed]` rules
     and `static/home.js` already wired to `jobs/full.json`;
   - [`claude-code/AGENTS.md`](claude-code/AGENTS.md) and [`claude-code/dev.mjs`](claude-code/dev.mjs), at the
     folder's root;
   - `site-package` (`site-package.exe` on Windows), or `site-package-tool.jar`.
2. Open Codex in that folder. It reads `AGENTS.md`, which points it at `BRIEF.md` and the site package tool.
3. Paste the completed [`CLIENT-INTAKE.md`](../CLIENT-INTAKE.md) (brand colours, logo, fonts, hostname, enabled
   features and any mockups or reference screenshots) as your first prompt.

## Check and preview as you build

In a second terminal (or in the background), run the watcher:

```sh
node dev.mjs package --company 'Acme Health'
```

On every save it runs `check` and restarts the local preview at `http://127.0.0.1:8765/`. If Codex runs in a sandbox
that does not keep background processes, let it run `./site-package check package --no-browser --json` after each edit
instead, and run `./site-package check package` (with Chromium accessibility checks) before packing.

## Upload it to Job Robot

1. Ask an owner or admin of the employer's workspace to create a **Designer** key in
   [dash.snaphop.ai](https://dash.snaphop.ai) under **Credentials > New key** with the one scope **Upload site
   packages**. It uploads, lists and discards packages and cannot activate anything or read candidate data.
2. Export the workspace's API address, the site's slug and the key in the terminal you run Codex from (never paste the
   key into the chat):

   ```sh
   export JOBROBOT_API='https://api.snaphop.ai/v1/workspaces/the workspace ID/jobrobot'
   export JOBROBOT_SITE='the site slug'
   export JOBROBOT_TOKEN='the key'
   ```

3. Ask Codex to run the full check, pack `package.zip`, and upload it:

   ```sh
   ./site-package check package
   ./site-package pack package package.zip
   curl -sS --max-time 120 -X POST "$JOBROBOT_API/tenants/$JOBROBOT_SITE/packages" \
     -H "Authorization: Bearer $JOBROBOT_TOKEN" \
     -H 'Content-Type: application/zip' \
     --data-binary @package.zip
   ```

   If Codex runs in a network-restricted sandbox, let Codex run `check` and `pack`, then run the `curl` command from
   your own shell (or upload `package.zip` on the site's **Design > Site package** page in the dashboard).
4. Someone allowed to change the site's branding previews and activates the uploaded version on the SnapHop dashboard.
