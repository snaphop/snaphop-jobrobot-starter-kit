# A career site for SnapHop Job Robot

This folder builds an employer's career site as a Job Robot **site package**: the frame Job Robot draws its job
listing, job pages and application form into, and any pages of the employer's own.

- `BRIEF.md` holds every rule the package is checked against. Read it before changing anything, and follow it as
  written. Nothing here adds a rule of its own.
- `package/` is the package. Everything you build goes in it, and nothing else does.
- `site-package` (`site-package.exe` on Windows) is the site package tool: `check`, `preview` and `pack`. It runs
  the same checks an upload runs, offline. Where the folder has `site-package-tool.jar` instead, write
  `java -jar site-package-tool.jar` for `./site-package` below.
- `dev.mjs` watches `package/`, checks it on every change and keeps the preview at `http://127.0.0.1:8765/` current.

## How to work

1. Start the watcher in the background, `node dev.mjs package --company 'the employer's name'`, and keep it running
   (or run `./site-package check package --no-browser --json` after each edit if your environment does not keep
   background processes).
2. After each change, read what it printed, or run `./site-package check package --no-browser --json`
   yourself, and fix every line it reports before you go on. A change is done when the package is valid.
3. Keep `<header>` and `<footer>` markup in sync between `layout.html` and every content page (`index.html`,
   `about/index.html`, etc.) whenever you change navigation or branding. Leave out the layout's own slots,
   such as `{{jobAlerts}}` and `{{pageViews}}`: a content page receives none of them, and one copied there is
   published as written. Keep each page's own `aria-current="page"`.
4. Look at the result: the preview serves your own pages at `/`, the job listing at `/jobs/`, a job at
   `/jobs/accessibility-sample-job.html` and the application form at `/apply/accessibility-sample-job`. Check them at
   320 and at 1280 pixels wide if you can open a browser.
5. Before you call a version finished, run `./site-package check package` without `--no-browser`, so
   the accessibility check runs too, and fix what it reports. If it says `accessibility: not run` and exits 3, run
   the install command it prints and check again. Only the generated pages block activation, but fix your own pages'
   findings as well.

## Uploading

Upload only when the person you are working with asks you to.

1. `JOBROBOT_API`, `JOBROBOT_SITE` and `JOBROBOT_TOKEN` must be set in the environment. Never print the key, write
   it to a file, or ask for it in the conversation: if one is not set, say how to set it, as `start/codex.md` and
   `start/claude-code.md` in the starter kit do. `JOBROBOT_URL` and `JOBROBOT_KEY` are the names from before Job Robot
   moved to the SnapHop dashboard, and its old keys no longer work: if only those are set, say so and how to set the
   new ones.
2. Run the full check above, then `./site-package pack package package.zip`.
3. Upload the ZIP directly (prefer `curl` to any MCP upload tool so the archive is sent as-is without base64 overhead):

   ```sh
   curl -sS --max-time 120 -X POST "$JOBROBOT_API/tenants/$JOBROBOT_SITE/packages" \
     -H "Authorization: Bearer $JOBROBOT_TOKEN" \
     -H 'Content-Type: application/zip' \
     --data-binary @package.zip
   ```
4. If the answer is `PACKAGE_INVALID`, fix every problem it lists and upload again. If it is `401`, the key is unknown,
   expired or revoked; `403` `SCOPE_DENIED`, the key lacks **Upload site packages**; `404` `SITE_NOT_FOUND`, the site
   is not in that workspace: say which, and ask the person to fix it rather than retrying. Otherwise report the
   package's `sha256` and say that someone allowed to change the site's branding activates it from the Site package
   page in Career Sites on the dashboard. You cannot activate it, and must not try another way.

## Content

Use the employer's real words and images only as the person you are working with provides them. Never put a
candidate's details, an analytics ID or a credential in the package.
