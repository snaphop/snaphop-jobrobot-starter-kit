# Start in Claude Code

How to build an employer's career site in Claude Code, see every change in a few seconds, and upload it to Job Robot
from the same session. Claude Code
writes the package as files on your machine, runs the same checks the upload runs, and uploads it with a key from the
employer's workspace on the SnapHop dashboard. You never need Job Robot's source code: this kit, the site package tool and the workspace are
all of it. The rules the package is checked against are all in [`BRIEF.md`](../BRIEF.md).

## What you need

- **The site package tool for your system**, `site-package` (`site-package.exe` on Windows), from the kit's latest
  release, checked against its `SHA256SUMS`; the kit's README says how, and how to allow it on a Mac. It needs no
  Java. If you would rather use Java 25 or later, `site-package-tool.jar` from the same release does the same; the
  watcher uses it when there is no executable beside it.
- **Node.js 26**, for the watcher here, and for the tool's accessibility check and preview. The first time the
  tool needs Chromium it prints the one command that installs it.
- To upload: the employer's workspace ID, the site's slug, and a key from an owner or admin of the employer's
  workspace (below).

## Set up the project

1. Make a folder for the site, and copy into it:
   - [`BRIEF.md`](../BRIEF.md);
   - [`starter/`](../starter/) **or** any theme folder from [`gallery/`](../gallery/) (such as `gallery/horizon/`),
     renamed `package/`: the package Claude Code restyles;
   - [`claude-code/CLAUDE.md`](claude-code/CLAUDE.md) and [`claude-code/dev.mjs`](claude-code/dev.mjs), at the
     folder's root;
   - `site-package` (`site-package.exe` on Windows), or `site-package-tool.jar`.
2. Open Claude Code in that folder. It reads `CLAUDE.md`, which points it at `BRIEF.md` and the tool.
3. Tell it the employer's brand -- colours, logo, typefaces, the tone of the words -- the site's hostname, and
   whether the employer offers job alerts and the site's assistant (see [`CLIENT-INTAKE.md`](../CLIENT-INTAKE.md) for a
   ready-to-use checklist). If the look was explored elsewhere first, in a
   design canvas or a mockup, give Claude Code a screenshot of it, or its downloaded file, as the reference to build
   from: the package is still written here, as files.

## See every change as you make it

Ask Claude Code to start the watcher, or run it yourself in a second terminal:

```sh
node dev.mjs package --company 'Acme Health'
```

`--company` puts the employer's name on the generated pages, which otherwise say Example Company. On every save it runs `check` and prints what is wrong, by file and line, or that the package is valid; while it is
valid, the preview at `http://127.0.0.1:8765/` shows the current files: your own pages, and the job listing, a job,
the application form and its confirmation drawn in your layout with sample jobs. Reload the browser after a save.
Claude Code fixes what `check` reports before it moves on.

`check` also builds a release from the package with the sample jobs and runs publication's own checks on it, so a
link to a page the package does not have is reported by file, as `refused at publication`, before you upload. A link
to one particular job is a `needs` line instead, since only the site's own jobs decide whether it exists.

The accessibility check needs its Node modules and Chromium. Until they are installed, `check` without `--no-browser`
prints `accessibility: not run` with the command that installs them, and exits 3: a version is not finished until it
runs.

## Upload it to Job Robot

1. Ask an owner or admin of the employer's workspace to create a key for it. They sign in to the SnapHop dashboard,
   [dash.snaphop.ai](https://dash.snaphop.ai), open **Credentials** and choose **New key**: held by a service account
   named for the project, with the role **Designer** in Career Sites and its one scope, **Upload site packages**. A
   designer's key uploads, lists and discards the site's packages and nothing else: it reads no job, application or
   setting, and cannot activate anything. The secret is shown once. Revoke it on the same page when the work is done.
   A key made in Job Robot before it moved to the dashboard no longer works.
2. Put the workspace's API address, the site's slug and the key in the terminal you start Claude Code from, never in
   the conversation. The workspace ID is `ws_` and 32 letters and digits: the part after `/w/` in the address of any
   Career Sites page on the dashboard. The site's id is its slug, shown under its name on Career Sites' **Sites**
   page.

   ```sh
   export JOBROBOT_API='https://api.snaphop.ai/v1/workspaces/the workspace ID/jobrobot'
   export JOBROBOT_SITE='the site slug'
   export JOBROBOT_TOKEN='the key'
   ```

3. Ask Claude Code to upload. It runs `check` with the accessibility check as well, `pack`s the ZIP, and uploads it
   directly to `$JOBROBOT_API/tenants/$JOBROBOT_SITE/packages` (the full API reference is in
   [jobrobot.snaphop.ai/llms.txt](https://jobrobot.snaphop.ai/llms.txt)).
   Job Robot checks it again and answers its digest, or each problem by file and line, which Claude Code fixes before
   it uploads again.
4. In Career Sites on the dashboard, the site's **Design** tab has the **Site package** page, where **Preview** opens
   the whole site with the package and the site's own jobs in a new tab. Someone allowed to change the site's branding
   activates it there, which publishes it. Claude Code cannot activate: putting a design in front of candidates is a
   person's decision.

Upload when a version is worth showing, not on every save: each upload is kept as a version and runs Job Robot's own
accessibility check.

## Rounds recorded

| Date | Tool | Brief | What came out | Rounds to pass |
|---|---|---|---|---|
| 2026-11-30 | Claude Code | yes | A home page, a content page and the layout, in the project's `package/` | 1 |

The 2026-11-30 run was made by a fresh Claude Code agent given only the kit and the released jar, told not to look at
anything else, for a fictional employer, Acme Health. Every check it ran was valid, and the accessibility check passed
once installed. Looking at the preview, it found what `check` could not: that the brief described the listing's markup
as it was before the search, so the starter's listing rules matched nothing, and a starter rule that indented its own
cards. Both were fixed in the kit the same day. It also found that `check` passed a link to a deleted page and an
accessibility check that had not run; the next release of the tool reports both. That release, run on the same
package, found one more thing: the layout's `og:url`, which the brief's own example had put there and publication
refuses. The brief no longer suggests one, and the upload refuses it. Each run with this page adds a row here, and its package is kept as a
test case.
