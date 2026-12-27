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

The package has three parts, and a fourth if you design the job page.

1. **`package.json`**, the manifest. At minimum:

   ```json
   { "schemaVersion": 1, "name": "Acme careers site by Your Agency, v1.0" }
   ```

2. **`layout.html`**, the frame every generated page is rendered into: the header, navigation and footer, with
   slots where the product puts its content. It is HTML and CSS only.

3. **Content pages**, optional: your own pages, each a folder with an `index.html`. `index.html` at the root is the
   home page at `/`; `about/index.html` is `/about/`. A content page is a complete HTML document with its own header
   and footer, and it may use JavaScript within the limits below.

4. **`job.html`**, optional: the inside of each open role's page in your own markup, with slots where the product
   puts the role. It is HTML and CSS only, like the layout, and the layout still frames it.

Everything else is assets: stylesheets, images and fonts, referenced by relative or root-relative path.

## The layout

- Begin with `<!doctype html>` and `<html lang="...">`.
- Use these slots, and nothing else that is dynamic. They are replaced by text; there is no logic, no loops and no
  conditionals.

  | Slot | Where | Meaning |
  |---|---|---|
  | `{{head}}` | once, on its own line inside `<head>`, after your own links | the page's description and structured data (not its `<title>`: that is yours, below), and on the listing the search's small script and style, which keep the listing out of sight while a search in the address loads |
  | `{{content}}` | once, on its own line inside `<body>`, where the page goes | the listing, the job, the form |
  | `{{title}}` | in `<title>`, which the layout must have, and anywhere else text goes: in an element's text, or in a `title`, `alt`, `aria-label` or `content` attribute. Not in a link, a style, a class, an attribute's name or a comment | the page's title, written as below |
  | `{{company}}` | wherever `{{title}}` may stand, as often as wanted | the employer's name |
  | `{{base}}` | optional; only at the start of an `<a href>` or a `content` attribute, followed by nothing or by `/`, `?` or `#` | the site's public address, such as `https://careers.acme.com` or `https://acme.com/careers`, with no slash at the end |
  | `{{pageViews}}` | optional; at most once, in an element's text inside `<body>`, such as the footer's, and not inside a link | where the site counts its page views, a link, `<a href="...page-views.html">Page counts</a>`, to the page that says what is counted; where it doesn't, nothing. Write it where an empty slot leaves nothing behind, such as at the end of a sentence in the footer, not as the only thing in a list item |
  | `{{jobAlerts}}` | optional; as `{{pageViews}}`: at most once, in an element's text inside `<body>`, and not inside a link | where the site offers job alerts, a link, `<a href="https://...-apply.../alerts/">Get job alerts</a>`, to the sign-up on the apply hostname; where it doesn't, nothing. Write it where an empty slot leaves nothing behind, as `{{pageViews}}` |

  The layout's `<title>` must include `{{title}}`, and should name the employer with `{{company}}` beside it, for
  example:

  ```html
  <title>{{title}} | {{company}}</title>
  ```

  Another plain separator such as `·` (`<title>{{title}} · {{company}}</title>`) is also accepted.

- Put `{{content}}` inside a container with an `id` that the skip link targets. Do not wrap it in `<main>`: the
  generated content brings its own `<main>`.
- **No JavaScript at all.** No `<script>`, no `onclick` or any other event handler, no `javascript:` links, no
  `<noscript>`. Also none of `<form>`, `<iframe>`, `<object>`, `<embed>`, `<video>`, `<audio>`, `<canvas>`, `<dialog>`,
  `<template>`, `<input>`, `<button>`, `<select>` or `<textarea>`, and no `<meta http-equiv>`. Navigation is links: for
  mobile viewports, use wrapping flex links rather than a JavaScript hamburger menu or a checkbox hack.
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
  `https://careers.acme.com/`. Leave the link out if they do not offer it, because the
  page is not there until they do. Do not build a chat box of your own: the assistant is a page the product serves.
  Where they offer it, every page also gets its launcher, a button in the bottom right corner that the product adds
  before `</body>`: leave that corner free of anything a candidate must reach, or move the launcher with
  `--snaphop-assist-bottom` and `--snaphop-assist-right` on `:root` (its font is `--snaphop-assist-font`). On a page of
  your own it opens the chat in a panel where `package.json` lists the apply origin under `hosts.frames`, and is a link
  to `/assist/` otherwise.
- The launcher, its panel and the chat take the site's own look: its colors, typeface, heading style and button
  corners, read from your stylesheets when the site publishes. To say them exactly, set any of these custom properties
  on `:root`: `--sh-chat-primary` and `--sh-chat-on-primary` (the launcher, the panel's header and the candidate's
  messages, and the text on them), `--sh-chat-accent` (links and the focus ring), `--sh-chat-text` and
  `--sh-chat-surface`, each a hex color; `--sh-chat-font` and `--sh-chat-heading-font`, a font stack whose first family
  is one your pages use; and `--sh-chat-radius` and `--sh-chat-button-radius`, in pixels. Anything else in them is
  ignored. Colors that would not read are adjusted. A face you serve from your own files is used in the chat too; one
  from a font service is used on your pages and falls back to a similar face in the chat, so name a fallback of the
  same kind (a serif for a serif) after it. The chat's main color is read from your main button's solid fill, and a
  gradient has none: beside a gradient, set a `background-color` the browser draws beneath it, or `--sh-chat-primary`.
  The panel's header shows the logo uploaded in Site settings, not a file of your package.
- Write `{{jobAlerts}}` in the layout's footer, so every page links to job alerts once the employer offers them. It
  becomes a link to `/alerts/` on the **apply hostname**, such as `https://careers-apply.acme.com/alerts/`, worded
  "Get job alerts", and nothing while they don't, because the page is not there until they do. A candidate sets
  one up there by describing the work they want, with no account, and the product emails them new roles that match.
  On a content page of your own, which receives no slot, link that address by hand only if they offer alerts. Do not
  build a sign-up form of your own: the alert, its address and its confirmation are the product's, on the apply
  hostname.
- Style the generated markup. It uses plain elements. The listing is `<main>` with an `<h1>`, then the search's own
  `<div data-snaphop-jobsearch>`, holding a `<p>` with the count, a `<nav aria-label="Browse jobs">` of `<section>`s,
  and `<div id="jobs">` with one `<article class="job-card">` per job -- an `<h2>` with the link, then a paragraph for
  each fact it states: the company only where it is not the site's own (`job-company`), the place as "Bensenville, IL"
  (`job-place`, absent for a role with none), the employment type beside it (`job-type`) -- then how long ago it was posted, "Posted 5 weeks
  ago" as of the release, in a `<time class="job-posted">` whose `datetime` is the exact time, and a "View job" paragraph (`job-view`) whose link repeats the title's for the eye
  alone -- then a `<nav aria-label="Job pages">`, whose Previous on the first page and Next on the last are a
  `<span class="page-disabled" aria-disabled="true">` rather than a link: style them as disabled. Style the card's parts by these classes, not by their position: a
  part a role does not have, such as its place, is left out rather than left empty. Where the site has a talent community, a
  `<p class="talent-community">` with its link follows that `<div>`, outside it. When a visitor searches, the search
  draws its results in that `<div>` in its own design; on dark themes, set `color-scheme: dark;` on `:root` so native
  form controls and embedded widgets match your palette. A job page is `<main>` with a `<nav class="breadcrumb">` (All jobs, then the role), an `<h1>`, the company, a paragraph for each fact
  as `<strong>` and its value (each date a `<time>`, "Updated" among them where the role changed after it was posted),
  the description, a `<section>` of what the role requires, `<a class="button">` to apply,
  a `<section class="share">` of share links, and a link to its Markdown; to draw it in your own markup instead, add
  `job.html` (below). The apply form is a
  `<form>` with `<label>`s, `<fieldset>`s, inputs and a `<button type="submit">`, with `#form-errors` and
  `[role="alert"]` for errors. Where the site shows a notice at collection, a `<section class="collection-notice">`
  with an `<h3>` and short paragraphs comes before the submit button, in place of the privacy line. The pages on the apply hostname -- the apply form, the general application, job alerts,
  the assistant and its "Page not found" page -- start their `<main>` with the same `<nav class="breadcrumb">`, from
  Home and All jobs to the page. The starter's stylesheet covers all of it under the comment *Generated pages*.

### Application steps

Job Robot generates the steps inside one form. Style the markup with CSS. Leave the controls and navigation to
Job Robot. A step looks like this when it is visible.

```html
<section class="form-step" data-step="0" aria-labelledby="form-step-0">
  <h3 id="form-step-0" tabindex="-1">Step 1 of 3: About you</h3>
  <!-- Job Robot inserts the fields here. -->
</section>
```

- Style the heading with `.form-step > h3`. It receives focus when the applicant changes steps. Keep its focus
  outline visible. The count changes when an answer skips a step, so use the heading Job Robot supplies.
- The form places Back, Next and the submit button in `.step-navigation` after the sections. Save for later
  can appear there too. Leave hidden sections and buttons hidden. Avoid rules that override `[hidden]` or
  `display: none`.
- A review step uses the same section markup. If signing is enabled, the final section uses
  `data-step="signing"` and the heading ID `form-step-signing`. A form without steps can place fields directly
  under the form.

## The job page

`job.html`, at the root beside `layout.html`, is optional. With it, every open role's page at `/jobs/<id>.html` is
drawn from your markup, inside the layout. Without it, the product draws the page described above. A closed role's
page always keeps the product's own markup. The starter's `job.html` reproduces the product's page and adds the
application form below Apply, so restyle a copy of it.

- It is a fragment, not a document: what `{{content}}` holds on a job page. No `<!doctype>`, `<html>`, `<head>`,
  `<body>`, `<title>` or `<meta>`; the layout and `{{head}}` bring those.
- It holds exactly one `<main>` and exactly one `<h1>`, with `{{job.title}}` in the `<h1>`. Every `{{job.…}}` slot sits
  inside the `<main>`.
- The layout's rules apply unchanged: no JavaScript, no event handlers, forms, frames or `<template>`, links only
  root-relative, `https:`, `mailto:`, `tel:` or `#`, and stylesheets, images and fonts only from the package. The
  layout's `{{title}}`, `{{company}}` and `{{base}}` work here too.
- The slots are fixed and filled once. A role whose title happens to contain `{{job.apply}}` shows that text; it fills
  nothing.

  | Slot | What it becomes | How often |
  |---|---|---|
  | `{{job.title}}` | the role's title, as text | at least once, inside the `<h1>` |
  | `{{job.company}}` | the company the role names, as text | at least once |
  | `{{job.places}}` | the role's places, as text: a US place as its city and state, "Bensenville, Illinois", with no "United States"; elsewhere city, region and country | at least once |
  | `{{job.posted}}` | the date it was posted, in the site's time zone and language, as text | any |
  | `{{job.postedAgo}}` | how long ago it was posted, as the cards say it ("Posted 5 weeks ago"), as of the site's last publication, as text | any |
  | `{{job.brief}}` | the first line or two of the role's generated summary, about 160 characters at most and cut after a sentence or a whole word, as text; empty when the role has no summary | any |
  | `{{job.fact:KEY}}` | one classification's value, such as `{{job.fact:type}}`; empty when the role has none | any |
  | `{{job.applyUrl}}` | the role's address on the apply hostname | any, only at the start of an `<a href>` |
  | `{{job.facts}}` | every fact the role states, as a `<dl class="facts">`, each date in a `<time>`, "Updated" among them where the role's content changed after the day it was posted; a value such as "Not Applicable" is left out, and a reference ID, where the site publishes them, is labelled "Job ID" | exactly once |
  | `{{job.summary}}` | the summary `<section>`, where the role has one | at most once |
  | `{{job.description}}` | the role's description, as the HTML its feed gave | exactly once |
  | `{{job.requirements}}` | the `<section>` of what the role requires | exactly once |
  | `{{job.apply}}` | the Apply link, `<a class="button">` | exactly once |
  | `{{job.applyForm}}` | the application form on the page, in a `<section class="apply-form" id="apply">` (below) | at most once, after `{{job.apply}}` |
  | `{{job.accommodation}}` | where to ask for an accommodation, `<p class="accommodation">`, or nothing | exactly once |
  | `{{job.howWeHire}}` | how the site hires, `<section class="how-we-hire">` with an `<ol>` of steps and up to two `<p>`, or nothing where the site hasn't said; a template that leaves it out gets it after `{{job.accommodation}}` | at most once |
  | `{{job.team}}` | the teams that hire for the role (ADR 0148), `<section class="team">` with an `<h3>` and a `<p>` for each, or nothing where no team names what the role is listed under; a template that leaves it out gets it after how the site hires | at most once |
  | `{{job.benefits}}` | the site's benefits, `<section class="benefits">` with a `<ul>` and a link to `/working-here.html`, or nothing; left out, it comes after the team | at most once |
  | `{{job.faqs}}` | the site's common questions, `<section class="faqs">` with a `<details>` for each, or nothing; left out, it comes after the benefits | at most once |
  | `{{job.stories}}` | the first two stories the site's employees confirmed (ADR 0148, section 6), `<section class="stories">` with a `<figure>` for each, or nothing; left out, it comes after the common questions | at most once |
  | `{{job.share}}` | the `<section class="share">` of share links | exactly once, after `{{job.apply}}` |
  | `{{job.related}}` | the related roles' `<section class="related-jobs">`, or nothing: a list of each role's title as a link, then its place (`<small class="job-place">`) and employment type (`<small class="job-type">`), and the first line or two of its summary (`<p class="job-brief">`) where it has one | exactly once, after `{{job.description}}` |
  | `{{job.back}}` | the listing's address | at least once, only at the start of an `<a href>` |
  | `{{job.markdown}}` | the role's Markdown | at least once, only at the start of an `<a href>` |

- A text slot stands in text, or in a `title`, `alt` or `aria-label` attribute, never in a link, a `src` or a style.
- An address slot begins an `<a href>`, followed by nothing, by `?` or by `#`: `<a href="{{job.applyUrl}}?source=hero">`.
- A slot that becomes markup stands on its own line inside a block such as `<main>`, `<div>`, `<section>` or
  `<article>`, never inside a `<p>`, a heading or a link.
- `{{job.applyForm}}` puts the application form on the role's page. It becomes a `<section class="apply-form"
  id="apply">` holding an `<h2>`, the form in an `<iframe>` and a `<p>` with an "Apply now" link
  (`<a class="button">`). The frame stays hidden until the form says it's ready; then the link is hidden and Apply
  scrolls to the form. If the form never loads, the frame is removed and the link stays. Style the section, the
  `iframe` and the link in your stylesheet; the form inside the frame uses your layout's stylesheet too.
  - The form is framed only where the site's address may embed it: a site on its SnapHop address, or on its own domain
    with its own apply hostname beside it. Elsewhere, and in the preview, the section holds the link alone, so design
    it to look right either way.
  - The accessibility check then judges the form inside the frame, at both widths, and the package can't be activated
    until it passes.
- A classification key that no role of the site's feed states gives an empty `{{job.fact:KEY}}`. The upload and the
  site package tool warn about one, without refusing the package; give the tool the site's `jobs/full.json` with
  `--feed` to check against the site's own roles.
- Don't draw a job page of your own in a content page from `jobs/full.json`. Search engines, the sitemap, job alerts and
  share links all lead to `/jobs/<id>.html`, so a second page in another design is one most candidates never see. Link
  your own search and cards to each role's `url` in `jobs/full.json`.

## Content pages

- A complete document: `<!doctype html>`, `<html lang>`, `<head>` before anything else, `<title>`, a viewport meta.
- Repeat the header and footer from the layout. Links may be root-relative, `/about/`, which publication writes
  relative to the page, or relative, `../about/`.
- JavaScript is allowed, with limits: no event-handler attributes, no `javascript:` links, and every `<script src>`,
  `<iframe src>` and `<form action>` must name a file in the package or a host the manifest declares. One form
  action more is allowed: a search box may send `term` and `locations` to the listing, as
  `<form action="/jobs/" method="get">`. An inline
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
- A content page may show a job's application form in a frame. A role's own page does this with `{{job.applyForm}}`
  in `job.html` instead, with no script or declaration of yours (see "The job page"). Frame
  the job's `applyUrl` from `jobs/full.json` with `?embed=1` added, declare the apply hostname under `frames` in
  `package.json`, and give the frame a `title`:

  ```html
  <iframe id="apply" title="Application for Site Engineer" src="https://careers-apply.acme.com/apply/ID?embed=1"></iframe>
  ```

  The form inside is drawn with your layout's head, so your stylesheet styles it: target `body[data-apply-embed]`
  and `#application-form`. It tells the page four things by `postMessage`, each `{type: "snaphop-apply", event}`:
  `ready`, `height` with the number of pixels to size the frame to, `focus` with the offset to scroll to when it
  moves focus to a field, and `submitted` with the job's `jobId` once the application is received (`null` for the
  general application). Listen only to messages whose `origin` is the apply hostname's, and if no `ready` arrives
  within a few seconds, replace the frame with a link to the `applyUrl`: that is what a site whose addresses cannot
  frame it looks like -- an own career domain whose apply flow stays on the SnapHop address, or the employer's website
  under a path until they ask for it. The page never sees what the candidate types, nor the receipt or follow code,
  which stay in the frame for the candidate to copy.

  This script does all four. Save it in the package, for example as `js/apply-frame.js`, and load it with `defer`
  from the page that holds the frame:

  ```js
  const frame = document.querySelector("#apply");
  const applyOrigin = new URL(frame.src).origin;
  let ready = false;
  addEventListener("message", event => {
    if (event.origin !== applyOrigin || event.source !== frame.contentWindow) return;
    const message = event.data;
    if (!message || message.type !== "snaphop-apply") return;
    if (message.event === "ready") ready = true;
    if (message.event === "height" && Number.isFinite(message.height)) frame.style.height = `${message.height}px`;
    if (message.event === "focus" && Number.isFinite(message.top)) {
      scrollTo({top: frame.getBoundingClientRect().top + scrollY + message.top - 80});
    }
    if (message.event === "submitted") {
      // Tag Manager: trigger on the custom event job_application_submitted, and send it as a GA4 event.
      (window.dataLayer = window.dataLayer || []).push({event: "job_application_submitted", job_id: message.jobId});
    }
  });
  setTimeout(() => {
    if (ready) return;
    const address = new URL(frame.src);
    address.searchParams.delete("embed");
    frame.replaceWith(Object.assign(document.createElement("a"), {href: address.href, textContent: "Apply for this job"}));
  }, 5000);
  ```

  A site with Google Analytics and no Tag Manager sends the event with
  `gtag("event", "job_application_submitted", {job_id: message.jobId})` in place of the `dataLayer` line. Either way,
  the analytics are the employer's, under the employer's own consent banner: declare their hosts as above, and count
  nothing before the visitor agrees.
- A content page has two kinds of slot, and no other product data: no jobs feed is written into it.
  - `{{company}}` becomes the site's company name. Writing the name out still works.
  - `{{words.KEY}}` becomes a word or sentence the employer can change without editing the package. Declare each in
    `package.json` with the text it shows until they do, at most 12:

    ```json
    { "schemaVersion": 1, "name": "Acme careers site by Your Agency, v1.0",
      "words": { "headline": "Find your next role", "intro": "Search our open roles and apply in minutes." } }
    ```

    A key is lower-case letters and digits, starting with a letter. The text is plain, on one line, at most 300
    characters. The employer sets their own on the Site package page.

    Optionally, give a word a label that page shows in place of its key, in plain text of at most 60 characters on
    one line. Label only words `"words"` declares; a word without a label is shown by its key:

    ```json
    "wordLabels": { "headline": "Headline above the search", "intro": "Sentence under the headline" }
    ```
  - Both are filled with escaped text, so they may stand only where text does: in an element's text, the `<title>`
    included, and in a `content`, `alt`, `title` or `aria-label` attribute whose value is in quotes. One in a
    script, a style, a template, a comment, an address, any other attribute or a value without quotes is refused, and
    so is a word `package.json` does not declare.

## Reading `jobs/full.json` from content pages

When a content page displays live open-role counts, featured roles, or team/location links, fetch
`new URL("jobs/full.json", document.baseURI)` (or `../jobs/full.json` one folder down) with `{credentials: "omit"}`.
Always keep static fallback links to `/jobs/` so the page works without JavaScript or when `openRoles` is `0`.

`jobs/full.json` has this structure:

```json
{
  "schemaVersion": 1,
  "company": "Acme Health",
  "site": "https://careers.acme.com",
  "openRoles": 4,
  "facets": {
    "locations": [
      { "value": "United States, Illinois, Springfield", "openRoles": 2, "url": "https://careers.acme.com/jobs/locations/united-states/illinois/springfield/", "markdownUrl": "..." }
    ],
    "categories": [
      { "value": "Nursing", "openRoles": 1, "url": "https://careers.acme.com/jobs/categories/nursing/", "markdownUrl": "..." }
    ],
    "types": [ ... ],
    "workplace": [ ... ],
    "seniority": [ ... ]
  },
  "jobs": [
    {
      "jobId": "registered-nurse-night-shift",
      "title": "Registered Nurse, Night Shift",
      "company": "Acme Health",
      "locations": [{ "city": "Springfield", "region": "Illinois", "country": "United States" }],
      "publishedAt": "2026-01-01T00:00:00Z",
      "expiresAt": null,
      "startDate": "2026-02-02",
      "endDate": "2027-02-01",
      "classifications": { "type": "Full-time", "categories": "Nursing" },
      "requirements": {
        "employmentType": "full-time",
        "seniority": "mid",
        "workplace": "on-site",
        "compensation": { "currency": "USD", "minimum": 72000, "maximum": 86000, "unit": "year", "statedByEmployer": true },
        "skills": ["Patient care", "Triage"]
      },
      "url": "https://careers.acme.com/jobs/registered-nurse-night-shift.html",
      "markdownUrl": "https://careers.acme.com/jobs/registered-nurse-night-shift.md",
      "applyUrl": "https://careers-apply.acme.com/apply/registered-nurse-night-shift",
      "descriptionMarkdown": "..."
    }
  ]
}
```

Any classification key or requirement field may be absent or `null` on a given role, and `jobs` may be empty when no
roles are open. Link role cards to `job.url` (not a custom client-side detail view), and facet links to `facet.url`.

## Counting applications

To count applications in the employer's analytics, name one JavaScript file of the package as its tracking script.
Usually that file loads Google Tag Manager:

```json
{
  "schemaVersion": 1,
  "name": "Acme careers site by Your Agency, v1.0",
  "trackingScript": "js/tracking.js",
  "hosts": {
    "scripts": ["https://www.googletagmanager.com"],
    "connections": ["https://www.google-analytics.com", "https://*.analytics.google.com"]
  }
}
```

- The site then gets a thank-you page at `/applied.html`, drawn in your layout. It says the application was received
  and links to the jobs. After a candidate applies, the confirmation links to it with "Back to ‹company› careers".
- The page runs `/js/applied.js`, which is the product's, then your tracking script, under your package's policy. A
  host your script reaches has to be declared under `hosts`, and an inline script runs only with
  `"allowInlineScripts": true`. The employer sees the script and the hosts when they activate the package.
- `/js/applied.js` pushes `{event: "job_application_submitted", job_id}` to `window.dataLayer` before your script
  runs. `job_id` is the job's public ID, and there is none for a general application. In Tag Manager, trigger the
  conversion on that custom event.
- The page holds nothing about the candidate or the application, and there is nothing to read in its address but the
  job ID. Don't look for an email or a receipt there.
- Only candidates who follow the link reach the page, so it counts fewer applications than were made. A form framed
  in a page of your own shows no link.
- The file must be a `.js` file in the package, named by its path from the package root. With a tracking script,
  your package cannot hold `applied.html` or `js/applied.js`. Content pages may load the same script.

## Privacy wording for the assistant

If the employer offers the assistant and turns on resume matching, the privacy notice the site links to has to say
so; matching is not offered without one. The page is usually the employer's own, outside the package; give them this
paragraph to adapt (version 2, 2026-12-19: it names Anthropic, its 30 days' retention and processing in the United
States, which version 1 did not):

> **Careers assistant.** Our careers site offers an assistant that answers questions about our open roles from the
> roles and pages the site publishes. Your questions, and if you choose to compare your resume with our roles, its
> text, are processed in the United States: they are sent through SnapHop, our careers site's provider, to
> Anthropic's Claude Haiku model, which keeps them for 30 days and does not train its models on them. Email addresses, telephone numbers and links are removed from a
> resume first; the rest, your name included, is used. The assistant does not keep your resume: an uploaded document
> is deleted once the comparison is made, the comparison is shown to you alone, and it is not part of any
> application. Nothing reaches us unless you apply. A conversation keeps its last few turns, without your resume's
> text, for two hours at most, so the assistant can answer a follow-up.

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

## Privacy wording for where applications come from

Every site records where each application came from (ADR 0145): the name of the outside site that sent the candidate to
the role's page, and the campaign and kind of link where the link names them. The privacy notice the site links to has
to say so. Give the employer this sentence to add:

> **Where you came from.** With your application we keep the name of the site that sent you to the job, and the
> campaign and kind of link where the link names them, only to count which ones bring applications.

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
  for a visitor to object, drawn in your layout and published only while the site counts them; link it with
  `{{pageViews}}`, never by its path, which would be a dead link on a site that counts nothing), `/js/beacon.js`
  (the script that counts them; the rest of `js/` is yours), `/applied.html` and `/js/applied.js` when the package
  names a tracking script (see Counting applications), and any root file named as 32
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

## Multi-language and right-to-left (RTL) sites

- Set `<html lang="...">` in `layout.html` and every content page to the site's primary BCP 47 language tag (such as
  `en`, `fr`, `de`, `es`, `ja`, `ar`).
- For right-to-left languages (`ar`, `he`, `fa`, `ur`), set `dir="rtl"` on `<html>` and prefer CSS logical properties
  (`margin-inline`, `padding-inline`, `border-inline-start`, `text-align: start`) so both your pages and the generated
  listing, job, and apply pages mirror cleanly.
- When self-hosting WOFF2 fonts for non-English sites, include the required character subsets (for example `latin-ext`
  for European diacritics, `cyrillic`, `arabic`, or CJK subsets) while staying within the 500-file and 20 MiB archive
  limits.

## Before upload

Zip the folder's contents, not the folder:

```sh
cd my-package && zip -qrD -X ../my-package.zip .
```

The upload answers with every problem it found, by file and line, or with nothing to fix. Paste the report back
into your tool and fix each line; the rules do not bend, and nothing is corrected silently.
