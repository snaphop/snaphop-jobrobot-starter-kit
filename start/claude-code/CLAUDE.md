# A career site for SnapHop Job Robot

This folder builds an employer's career site as a Job Robot **site package**: the frame Job Robot draws its job
listing, job pages and application form into, and any pages of the employer's own.

- `BRIEF.md` holds every rule the package is checked against. Read it before changing anything, and follow it as
  written. Nothing here adds a rule of its own.
- `package/` is the package. Everything you build goes in it, and nothing else does.
- `site-package-tool.jar` is the site package tool: `check`, `preview` and `pack`. It runs the same checks an upload
  runs, offline.
- `dev.mjs` watches `package/`, checks it on every change and keeps the preview at `http://127.0.0.1:8765/` current.

## How to work

1. Start the watcher in the background, `node dev.mjs package --company 'the employer's name'`, and keep it running.
2. After each change, read what it printed, or run `java -jar site-package-tool.jar check package --no-browser --json`
   yourself, and fix every line it reports before you go on. A change is done when the package is valid.
3. Look at the result: the preview serves your own pages at `/`, the job listing at `/jobs/`, a job at
   `/jobs/accessibility-sample-job.html` and the application form at `/apply/accessibility-sample-job`. Check them at
   320 and at 1280 pixels wide if you can open a browser.
4. Follow every link between your pages in the preview: `check` does not catch a link to a page the package does not
   have, and the release that would publish it is refused.
5. Before you call a version finished, run `java -jar site-package-tool.jar check package` without `--no-browser`, so
   the accessibility check runs too, and fix what it reports. If it says `accessibility: not run`, it still exits 0:
   run the install command it prints and check again. Only the generated pages block activation, but fix your own
   pages' findings as well.

## Uploading

Upload only when the person you are working with asks you to.

1. `JOBROBOT_URL`, `JOBROBOT_SITE` and `JOBROBOT_KEY` must be set in the environment. Never print the key, write it
   to a file, or ask for it in the conversation: if one is not set, say how to set it, as `start/claude-code.md` in
   the starter kit does.
2. Run the full check above, then `java -jar site-package-tool.jar pack package package.zip`.
3. Read `$JOBROBOT_URL/llms.txt`, find the command that uploads a site package, and run it with `$JOBROBOT_SITE`
   for `SITE_ID`, `$JOBROBOT_KEY` for the key and `@package.zip` as the body. Prefer that command to an MCP tool: it
   sends the file as it is.
4. If the answer is `PACKAGE_INVALID`, fix every problem it lists and upload again. Otherwise report the package's
   `sha256` and say that someone allowed to change the site's branding activates it from the Site package page. You
   cannot activate it, and must not try another way.

## Content

Use the employer's real words and images only as the person you are working with provides them. Never put a
candidate's details, an analytics ID or a credential in the package.
