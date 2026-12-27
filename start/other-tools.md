# Start in any other design tool

How to build an employer's career site in an AI design or app-building tool -- Lovable, Replit, v0, Bolt, or the
next one -- and upload it as a Job Robot site package. The rules the package is
checked against are all in [`BRIEF.md`](../BRIEF.md). Nothing about a tool is special-cased on upload, so what
works in one works in all of them.

[Claude Code](claude-code.md) and [Codex](codex.md) are the supported tools: each writes the package as files,
checks it on every save, previews it with Job Robot's own pages around it, and uploads it from the same session. Any other tool can produce a
package that passes, since the same checks decide, and this page is how. Its problems are not ones we fix for it.

## What you need

- **The site package tool for your system**, `site-package` (`site-package.exe` on Windows), from the kit's latest
  release, checked against its `SHA256SUMS`; the kit's README says how, and how to allow it on a Mac. It needs no
  Java. If you would rather use Java 25 or later, `site-package-tool.jar` from the same release does the same: write
  `java -jar site-package-tool.jar` wherever this page writes `./site-package`.
- **Node.js 26 and Chromium** for the accessibility check and the preview. The first time the tool needs Chromium
  it prints the one command that installs it.

## Before you build

1. Put [`BRIEF.md`](../BRIEF.md), whole and unchanged, where the tool reads instructions before it builds: its
   project or workspace knowledge, custom instructions or rules file if it has one, otherwise the first message.
2. Give it the [`starter/`](../starter/) package to restyle, as files if it takes them, or by pasting
   [`starter/layout.html`](../starter/layout.html) and [`starter/static/site.css`](../starter/static/site.css).
3. Tell it the site's hostname, for example `https://careers.acme.com/`, and the employer's brand -- colours, logo as
   SVG, fonts as WOFF2 -- and whether the employer offers job alerts and the site's assistant.
4. Ask for the package itself, in a folder of its own at the project's root:

   > Plain static HTML in a folder `acme-careers/` at the project's root: one folder per page, with `package.json`,
   > `layout.html` and `static/`, following the brief. No framework and no build step for that folder.

   Tools that build apps, such as Lovable, Replit, v0 and Bolt, usually keep a project of their own -- a React or
   Next.js app, a preview server -- whatever you ask for. Let them: the package is the folder alone, and the rest of
   the project is not part of it.

## If the tool can run commands

Put the executable for the system the tool runs its commands on into the project, renamed `site-package`: for a tool
in the cloud that is usually `site-package-linux-amd64`, not your own computer's. Where that system has Java 25 or
later, `site-package-tool.jar` does as well, and it is the one to use where the system's C library is musl rather
than glibc, as on Alpine Linux. Then tell the tool to run, after each change,

```sh
./site-package check acme-careers --no-browser --json
```

and to fix every line it reports until it exits 0. If the tool can keep a process running, the Claude Code start's
watcher, [`claude-code/dev.mjs`](claude-code/dev.mjs), does this on every save and keeps the preview below current;
it needs Node.js 26 and nothing else.

## If it cannot

Take the package folder out of the project untouched, and run `check` on it yourself:

- **From GitHub**, if the project syncs to a repository, or from the tool's download of the project.
- **Not through a text-only read.** An MCP server or API that returns files as text, as Lovable's `read_file` does,
  alters fonts and images. Take those from the published site or a download instead, and compare each with the
  text read of the same file.
- **Unpublish it afterwards** in the tool's own editor if it published the project to a public address that should
  not stay up.

```sh
./site-package check acme-careers --no-browser
```

If what came out is a static site that is not a package yet -- a bundler's `assets/`, a CDN font, an inline script in
the layout -- `convert` does the mechanical part and reports every change it made and every line it left to the tool:

```sh
./site-package convert my-export acme-careers
```

Give the tool every line of either report, verbatim, and take the folder out again. The rules do not bend, and
nothing is corrected for it. Three rounds is the most we allow; if it takes more, the
brief is what to look at, so tell us what the tool kept getting wrong. Keep every export.

## What `check` reports

- **`refused: … by file and line`**: what the upload refuses. Fix every line.
- **`refused at publication`**: the package uploads, but a release built from it would be refused, such as for a link
  to a page the package does not have. `check` builds that release with sample jobs to find these. Fix every line.
- **`needs`**: worth a look, and never blocks: an address a script builds from the site root, a page with no title
  or description, or a link to one particular job, which only the site's own jobs decide.
- **`accessibility:`**: the check activation runs, in a local Chromium, unless `--no-browser` skips it. If it says
  `not run`, `check` exits 3: run the install command it prints and check again.

It exits 0 when the package is fine, 1 when it has problems, 2 for a wrong command, and 3 when it, or the
accessibility check, could not run.

## Look at it

```sh
./site-package preview acme-careers --company 'Acme Health'
```

serves the package at `http://127.0.0.1:8765/`: your own pages at `/`, and the job listing at `/jobs/`, a job, the
application form and its confirmation drawn in your layout with sample jobs, as Job Robot will draw them. It reads
the package when it starts, so restart it after a change. Check the pages at 320 and at 1280 pixels wide.

## Upload it

When `check` passes without `--no-browser`, `pack` writes the ZIP and prints its digest:

```sh
./site-package pack acme-careers acme-careers.zip
```

Upload it on the site's **Site package** page in Career Sites on the SnapHop dashboard, or with the upload command in
Job Robot's guide, [jobrobot.snaphop.ai/llms.txt](https://jobrobot.snaphop.ai/llms.txt), using a key an owner or admin
creates on the dashboard's **Credentials**: held by a service account, with the role **Designer** in Career Sites and
its one scope, **Upload site packages**, which uploads, lists and discards packages and nothing else. Job Robot checks
the package again. It then waits on the Site package page, where **Preview** opens the whole site with it and the
site's own jobs, until someone allowed to change the site's branding activates it.

## Runs recorded

| Date | Tool | Brief | What came out | Rounds to pass |
|---|---|---|---|---|
| 2026-10-11 | Lovable | yes | A package in a folder of its own, beside Lovable's own preview app | 1 |
| 2026-10-12 | Lovable | yes | The same; one line refused, a checker fault since fixed | 2 |

Both runs were driven by an agent through Lovable's MCP server: the brief as the workspace's knowledge, the starter's
layout and stylesheet pasted into the first message, the hostname and the brand. The first was made from this page;
the second from a Lovable page of its own, since folded back into this one. Lovable's agent wrote itself checks from
the brief's rules, including the layout at 320 and 1280 pixels, so little had to be given back. In the second run
its first export was refused for one line, `[aria-invalid=true]`, which is valid CSS that the checker refused by its
own fault, since fixed; given the line, Lovable quoted every attribute value and its second export passed. Each
export is kept as a test case. A run with this page in another tool adds a row here.
