# Brief: build a careers site as a Job Robot site package

Paste this into the first prompt of your design tool, or save it as the project's instructions file, before you
start. It describes what you are building and the rules the package is checked against on upload. The
`starter/` folder next to this file already follows every rule; the fastest route is to start from a copy of it
and restyle it.

## What you are building

A **site package**: a folder of plain HTML, CSS, images and fonts that a careers site is built from. It is zipped
and uploaded as it is. Nothing in it is compiled or executed on the server.

The product generates the pages that show jobs: the listing at `/jobs/`, the pages for each job, the directories of
jobs by location and category, the search, the apply form and its confirmation. You do **not** build those. You
build the frame they are shown in, and any pages of your own.

The package has three parts.

1. **`package.json`**, the manifest. At minimum:

   ```json
   { "schemaVersion": 1, "name": "Acme careers site by Your Agency, v1.0" }
   ```

2. **`layout.html`**, the frame every generated page is rendered into: the header, navigation and footer, with
   slots where the product puts its content. It is HTML and CSS only.

3. **Content pages**, optional: your own pages, each a folder with an `index.html`. `index.html` at the root is the
   home page at `/`; `about/index.html` is `/about/`. A content page is a complete HTML document with its own header
   and footer, and it may use JavaScript within the limits below.

Everything else is assets: stylesheets, images and fonts, referenced by relative or root-relative path.

## The layout

- Begin with `<!doctype html>` and `<html lang="...">`.
- Use these slots, and nothing else that is dynamic. They are replaced by text; there is no logic, no loops and no
  conditionals.

  | Slot | Where | Meaning |
  |---|---|---|
  | `{{head}}` | once, on its own line inside `<head>`, after your own links | the page's description and structured data (not its `<title>`: that is yours, below), and on the listing the search's small script and style, which keep the listing out of sight while a search in the address loads |
  | `{{content}}` | once, on its own line inside `<body>`, where the page goes | the listing, the job, the form |
  | `{{title}}` | in `<title>`, which the layout must have, and anywhere else | the page's title, written as below |
  | `{{company}}` | anywhere, as often as wanted | the employer's name |
  | `{{base}}` | optional; only at the start of an `<a href>` or a `content` attribute, followed by nothing or by `/`, `?` or `#` | the site's public address, such as `https://careers.acme.com` or `https://acme.com/careers`, with no slash at the end |

  The `<title>` the layout must have is written exactly this way:

  ```html
  <title>{{title}} | {{company}}</title>
  ```

- Put `{{content}}` inside a container with an `id` that the skip link targets. Do not wrap it in `<main>`: the
  generated content brings its own `<main>`.
- **No JavaScript at all.** No `<script>`, no `onclick` or any other event handler, no `javascript:` links, no
  `<noscript>`. Also none of `<form>`, `<iframe>`, `<object>`, `<embed>`, `<video>`, `<audio>`, `<canvas>`, `<dialog>`,
  `<template>`, `<input>`, `<button>`, `<select>` or `<textarea>`, and no `<meta http-equiv>`. Navigation is links.
- `<link>` may only be `stylesheet`, `icon`, `apple-touch-icon` or `preload` (with `as` of `font`, `style` or `image`),
  and must name a file in the package. No CDN stylesheets and no Google Fonts links: bring fonts into the package.
- Inline `<style>` and `style=""` are allowed, and are parsed, so they must be valid CSS. A `<style>` inside an
  inline `<svg>` is not: put its rules in the page's own `<style>`.
- **Link to the site's own pages from the root**, `/about/` and `/jobs/`, and do not write its hostname into them.
  The same site may be served at its own hostname, from the employer's own website under a path such as
  `https://acme.com/careers/`, and at the employer's own domain, so the product writes each such link relative to
  the page it frames, and absolute on the site's address where the layout frames the apply form on a second hostname.
  `https://careers.acme.com/about/` would leave the employer's website. The stylesheet, icon and images the layout
  loads are root-relative too, `/static/site.css`, and must name files in the package.
- Where a tag needs the site's absolute address, as an `og:image` meta tag does, begin its value with `{{base}}`:
  `<meta property="og:image" content="{{base}}/static/img/share.png">`. Leave out `og:url` and a canonical link:
  `{{head}}` brings both, with each page's own address, and the upload refuses the layout's own.
- Link to `/jobs/` for the listing, `/jobs/locations/` and `/jobs/categories/` for the directories. Do not draw
  a jobs list, a search box or an apply form of your own in the layout.
- If the employer offers the site's assistant, link to it at `/assist/` on the **apply hostname**, which is the
  career hostname's first label with `-apply` added: `https://careers-apply.acme.com/assist/` beside
  `https://careers.acme.com/`. The starter's footer does. Leave the link out if they do not offer it, because the
  page is not there until they do. Do not build a chat box of your own: the assistant is a page the product serves.
- If the employer offers job alerts, link to them at `/alerts/` on the same **apply hostname**:
  `https://careers-apply.acme.com/alerts/`, with words such as "Get job alerts". A candidate sets one up there by
  describing the work they want, with no account, and the product emails them new roles that match. Leave the link
  out if they do not offer alerts, because the page is not there until they do. Do not build a sign-up form of your
  own: the alert, its address and its confirmation are the product's, on the apply hostname.
- Style the generated markup. It uses plain elements. The listing is `<main>` with an `<h1>`, then the search's own
  `<div data-snaphop-jobsearch>`, holding a `<p>` with the count, a `<nav aria-label="Browse jobs">` of `<section>`s,
  and `<div id="jobs">` with one `<article>` per job -- an `<h2>` with the link, a paragraph for each fact and a
  `<time>` -- then a `<nav aria-label="Job pages">`. When a visitor searches, the search draws its results in that
  `<div>` in its own design. A job page is `<main>` with a back link, an `<h1>`, the company, a paragraph for each fact
  as `<strong>` and its value, the description, a `<section>` of what the role requires, `<a class="button">` to apply,
  a `<section class="share">` of share links, and a link to its Markdown. The apply form is a
  `<form>` with `<label>`s, `<fieldset>`s, inputs and a `<button type="submit">`, with `#form-errors` and
  `[role="alert"]` for errors. The starter's stylesheet covers all of it under the comment *Generated pages*.

## Content pages

- A complete document: `<!doctype html>`, `<html lang>`, `<head>` before anything else, `<title>`, a viewport meta.
- Repeat the header and footer from the layout. Links may be root-relative, `/about/`, which publication writes
  relative to the page, or relative, `../about/`.
- JavaScript is allowed, with limits: no event-handler attributes, no `javascript:` links, and every `<script src>`,
  `<iframe src>` and `<form action>` must name a file in the package or a host the manifest declares. An inline
  `<script>` runs only if the manifest says `"allowInlineScripts": true`, and the employer sees that at activation.
  None of `<object>`, `<embed>`, `<base>`, `<meta http-equiv>`, `srcdoc`.
- A script's addresses are not rewritten. One built from the root, `fetch("/jobs/full.json")`, leaves the site when
  it is served under a path, so build each from the page's own address: `new URL("jobs/full.json", document.baseURI)`
  on the home page, `new URL("../jobs/full.json", document.baseURI)` on a page one folder down, or a relative address.
  The site package tool's `check` lists each root-relative string it finds in a script, without blocking.
- Declared hosts, by kind, each an `https://` origin in lower case with no path, at most 20 per kind:

  ```json
  {
    "schemaVersion": 1,
    "name": "Acme careers site by Your Agency, v1.0",
    "allowInlineScripts": true,
    "hosts": {
      "scripts": ["https://www.googletagmanager.com"],
      "connections": ["https://www.google-analytics.com", "https://*.analytics.google.com"],
      "frames": ["https://www.youtube-nocookie.com"],
      "images": ["https://www.google-analytics.com"]
    }
  }
  ```

  The kinds are `scripts`, `styles`, `images`, `fonts`, `connections`, `frames`, `forms` and `media`. Prefer no
  scripts at all: a site with none needs no declarations and nothing for the employer to approve.
- Video and audio cannot be package files. Host them on the employer's own media server or CDN and declare that
  host under `media`: `<video src>`, and a `<source>` or `<track>` inside a `<video>` or `<audio>`, must name a
  declared media host, and a video's `poster` an image in the package or a host declared under `images`. A looping
  video that plays by itself needs a control that pauses it (WCAG 2.2.2), and should not play for a visitor who asks
  for reduced motion.
- A content page may show a job's application form in a frame, as a job page of your own might. Frame
  the job's `applyUrl` from `jobs/full.json` with `?embed=1` added, declare the apply hostname under `frames` in
  `package.json`, and give the frame a `title`:

  ```html
  <iframe id="apply" title="Application for Site Engineer" src="https://careers-apply.acme.com/apply/ID?embed=1"></iframe>
  ```

  The form inside is drawn with your layout's head, so your stylesheet styles it: target `body[data-apply-embed]`
  and `#application-form`. It tells the page three things by `postMessage`, each `{type: "snaphop-apply", event}`:
  `ready`, `height` with the number of pixels to size the frame to, and `focus` with the offset to scroll to when it
  moves focus to a field. Listen only to messages whose `origin` is the apply hostname's, and if no `ready` arrives
  within a few seconds, replace the frame with a link to the `applyUrl`: that is what a site whose addresses cannot
  frame it looks like -- an own career domain whose apply flow stays on the SnapHop address, or the employer's website
  under a path until they ask for it. The page never sees what the candidate types.
- No product data is available in a content page. There is no slot, no jobs feed and no company name; write the
  name out.

## Privacy wording for the assistant

If the employer offers the assistant and lets it compare a candidate's resume with the open roles, the privacy notice
the site links to has to say so. The page is usually the employer's own, outside the package; give them this
paragraph to adapt:

> **Careers assistant.** Our careers site offers an assistant that answers questions about our open roles from the
> roles and pages the site publishes. If you choose to upload your resume to it, its text is read by an automated
> assistant to compare it with our open roles, with email addresses, telephone numbers and links removed first. The
> assistant does not keep it: the document is deleted once the comparison is made, the comparison is shown to you
> alone, and it is not part of any application. Nothing reaches us unless you apply. The assistant runs on a model
> service our platform operator has approved for this site's processing jurisdiction. What you ask it is not
> stored.

## Privacy wording for job alerts

If the employer offers job alerts, the privacy notice the site links to has to say what an alert keeps and where its
words go. Give them this paragraph to adapt:

> **Job alerts.** You can ask our careers site to email you new roles that match what you're looking for. We keep your
> email address and what you described, and where and which filters you chose, only to send you these emails, stored
> in **[need: the site's storage jurisdiction, EU or US]**. To find roles that match, what you described is sent to
> SnapHop's search service, which compares it with our new roles and does not keep it. An alert starts only once you
> confirm it from the email we send, and one you don't confirm within 48 hours is deleted. We email you at most once a
> day, only when a new role matches. Every email has a link that stops the alert and deletes it, and an alert runs for
> a year. Nothing reaches us unless you apply.

## Files and paths

- Accepted: HTML, CSS, JavaScript, Markdown, PNG, JPEG, GIF, WebP, ICO, WOFF2 and SVG. Types are checked by
  content, so a PNG named `.jpg` is refused. Nothing else: no `.txt`, `.json` other than the manifest, `.map`,
  `.ttf`, `.otf`, `.woff`, `.mp4`, `.pdf`, hidden files or `.gitignore`. Font licences stay outside the package.
  Video and audio load from a host declared under `media` instead (see Content pages).
- Fonts: WOFF2 only, in the package, loaded by `@font-face` with `url()` relative to the stylesheet. Fontsource
  publishes WOFF2 subsets of the Google Fonts catalogue.
- SVG is sanitized to a static image: shapes, text, gradients, masks and filters stay; scripts, links, foreign
  objects, event handlers and processing instructions such as `<?xml-stylesheet?>` do not. The `<?xml ...?>`
  declaration may stay.
- Paths are ASCII letters, digits, `.`, `-`, `_` and `@`, no leading dot, at most 200 characters, and no two
  paths may be the same apart from case.
- **Reserved**: these routes are generated for every site, and a package cannot place a file at them:
  `/jobs/`, `/assets/`, `/page/`, `/apply/`, `/api/` and `/sitemaps/` (anything under them), and `/sitemap.xml`,
  `/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/manifest.json`, `/index.md`, `/404.html` (the site's "Page not
  found" page, drawn in your layout), `/page-views.html` (what a site that counts its page views counts, and the way
  for a visitor to object, drawn in your layout and published only while the site counts them), and any root file named as 32
  hexadecimal characters and `.txt`, which is where a site's IndexNow key goes. Bundlers default to `assets/`; use
  `static/` instead.
- CSS is parsed. `url()` and `@import` must name files in the package, relative to the stylesheet. A `url()`,
  `image()` or `image-set()` whose value comes from `var()`, `env()`, `attr()`, `if()` or a custom function
  (`--name()`) is refused, since the check cannot tell which file it names.
- Every link within the site must name a page or file the site publishes: in `layout.html` and in each content
  page, every relative or root-relative `href`, form action and `src`, and every absolute link to the career
  hostname. A release with one that does not is refused before it goes live, and the Releases page lists each by page
  and target. The generated routes are always there, `/jobs/locations/`, `/jobs/categories/`, `/jobs/types/`,
  `/jobs/workplace/`, `/jobs/seniority/` and `/404.html` among them, whether or not an open role lists a value for a
  facet. Links to other sites, and to the apply hostname, are not held to this.
- Limits: 20 MiB archive, 500 files, 5 MiB per file, 50 MiB unpacked. No symbolic links, no `..`.

## Accessibility

Activation is blocked until the listing, a job, the apply form and its confirmation, rendered in your layout,
pass WCAG 2.2 AA checks in a browser at 320 pixels and at 1280. Content pages are checked and reported but do not
block. What fails most often:

- text contrast under 4.5:1, especially muted grey on white and white on a light accent;
- links and buttons with no visible focus style;
- the page wider than 320 pixels, from a fixed width, a wide image or a long unbroken word;
- missing `lang` on `<html>`, a missing `<title>`, headings out of order, an image without `alt`;
- a `<nav>` without an `aria-label` when there is more than one, and no skip link.

## Before upload

Zip the folder's contents, not the folder:

```sh
cd my-package && zip -qrD -X ../my-package.zip .
```

The upload answers with every problem it found, by file and line, or with nothing to fix. Paste the report back
into your tool and fix each line; the rules do not bend, and nothing is corrected silently.
