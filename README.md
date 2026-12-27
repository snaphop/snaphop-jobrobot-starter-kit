# SnapHop Job Robot starter kit

Everything an agency needs to design an employer's career site with an AI tool -- **Claude Code**, **Codex** (or
another CLI coding agent), or a hosted app builder such as Lovable, Replit or v0 -- and hand it over as a **site
package** for SnapHop Job Robot.

A site package is a folder of plain HTML, CSS, images and fonts: the frame Job Robot renders its job listing, job
pages and apply form into, the inside of each job page if you want to design that too (`job.html`), and any pages of
your own. You design it; Job Robot fills the job pages and runs the application form.

## What is here

| | |
|---|---|
| [`BRIEF.md`](BRIEF.md) | The package rules and `jobs/full.json` schema, written as instructions for a design tool. Put it into the tool before you design. |
| [`CLIENT-INTAKE.md`](CLIENT-INTAKE.md) | A 1-page discovery checklist to send to an employer and paste into your AI agent before building. |
| [`starter/`](starter/) | A minimal package that already follows every rule. Restyle a copy of it, or start from a `gallery/` theme. |
| [`start/`](start/) | How to start in [Claude Code](start/claude-code.md), [Codex / CLI agents](start/codex.md), or [any other tool](start/other-tools.md) such as Lovable, Replit or v0. |
| [`guides/`](guides/) | Agency cookbooks: [generated page markup](guides/generated-markup.md), [self-hosting WOFF2 fonts](guides/fonts-and-assets.md), [analytics & consent](guides/analytics-and-consent.md), and [multi-page header/footer sync](guides/multi-page.md). |
| [`fixtures/`](fixtures/) | Edge-case `jobs/full.json` feeds (`empty`, `messy-long`, `multilingual`): `check --feed` reports the `job.html` facts no role states, and the data shows what to design for. |
| [`examples/`](examples/) | Two finished packages by fictional agencies, `northbeam` and `fieldnote`, to see what a designed site looks like. |
| [`gallery/`](gallery/) | The 20 premade packages Job Robot's gallery offers (browse [`gallery/index.html`](gallery/index.html) and [`catalogue.json`](gallery/catalogue.json)). Copy any folder, edit it, check it and upload it as your own package. |
| [`career-site-templates/`](career-site-templates/) | Standalone visual concept mockups that inspired `gallery/`. **Not valid site packages** (they use Google Fonts, inline scripts and mock data); use `gallery/` or `starter/` for real packages. |
| [Releases](https://github.com/snaphop/snaphop-jobrobot-starter-kit/releases) | The site package tool, which checks a package on your machine exactly as the upload does: an executable for each system, and `site-package-tool.jar` for Java. |

## The steps

1. **Start** in your tool with the brief and the starter, as the page for that tool in `start/` describes.
2. **Check** what the tool exports with the site package tool, and paste every line of its report back into the
   tool until it passes. A tool that can run commands can run the check itself.
3. **Pack** the folder into the ZIP to upload, and upload it from the Site package page in Career Sites on the SnapHop
   dashboard, or with the upload command in Job Robot's `/llms.txt` and a Designer key, as the Claude Code guide shows. The
   upload runs the same checks; the employer activates the site once its accessibility check passes.

## The site package tool

### Get it

From the [latest release](https://github.com/snaphop/snaphop-jobrobot-starter-kit/releases/latest), download the
executable for your system, which needs nothing else installed:

| System | File |
|---|---|
| macOS, Apple silicon | `site-package-macos-arm64` |
| macOS, Intel | `site-package-macos-amd64` |
| Windows | `site-package-windows-amd64.exe` |
| Linux, x86-64 | `site-package-linux-amd64` |
| Linux, ARM | `site-package-linux-arm64` |

Check it against `SHA256SUMS` from the same release, then put it in your project as `site-package`
(`site-package.exe` on Windows):

```sh
grep site-package-macos-arm64 SHA256SUMS | shasum -a 256 -c    # sha256sum -c on Linux
mv site-package-macos-arm64 site-package && chmod +x site-package
```

On Windows, compare `(Get-FileHash site-package-windows-amd64.exe).Hash` with its line in `SHA256SUMS`, then rename
the file `site-package.exe`.

The executables are not signed. On a Mac, one downloaded in a browser will not open until you allow it: run
`xattr -d com.apple.quarantine site-package`, or allow it under **System Settings > Privacy & Security**. Windows may
warn before it runs one; choose **More info > Run anyway**. A download with `curl` is not marked.

If you would rather use Java, `site-package-tool.jar` from the same release does the same with Java 25 or later:
write `java -jar site-package-tool.jar` wherever these pages write `./site-package`.

The accessibility check and the preview also need Node.js 26 and Chromium; the tool says how to install them the
first time it needs them.

### Use it

```sh
./site-package check my-package            # the upload's checks, then the accessibility check
./site-package check my-package --no-browser --json   # the same without Chromium, for a tool to read
./site-package convert my-export my-package
./site-package preview my-package          # the site with sample jobs at http://127.0.0.1:8765/
./site-package pack my-package             # my-package.zip and the digest the upload will show
```

On Windows, write `.\site-package.exe` for `./site-package`.

The tool works offline and sends nothing anywhere. Exit status 0 means the package is fine, 1 that it has problems,
2 a usage error or an export `convert` will not guess at, and 3 that the tool, or the accessibility check without
`--no-browser`, could not run.

A new release is cut only when the tool changes. Each release says which checks changed, so a package that passed
an older release may need another look.

## Licence

The brief, the starter, the guides and the examples are under the [MIT licence](LICENSE), so copy and adapt them
freely; the example fonts are under the SIL Open Font License, in [`font-licenses/`](font-licenses/). The site
package tool, the jar and the executables built from it, is free to run and to pass on unmodified, under
[its own terms](CHECKER-LICENSE.md).

## Questions and problems

If the brief keeps leading a tool to the same mistake, or the tool reports something you think is wrong, open an
issue here with the report and the tool you used. Do not attach a site with a real employer's unpublished content,
or anything about candidates.

This repository is published from SnapHop's own source, so pull requests are read but not merged here: what they
change is made at the source and appears in the next update.
