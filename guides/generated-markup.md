# Generated Page Markup Reference

These snapshots show the exact `<main>` HTML produced by Job Robot (captured from `site-package 2026.12.10`) so
designers and AI agents can write accurate CSS selectors without guessing.

Your `layout.html` wraps each `<main>` inside your content container (for example `<div class="wrap page" id="page-content">`).

## 1. Job listing (`/jobs/`)

```html
<main>
  <h1>Careers at Acme Health</h1>
  <div data-snaphop-jobsearch="" data-release="preview" data-data="search/..." data-job-links="plain">
    <p>4 current openings</p>
    <nav aria-label="Browse jobs">
      <section>
        <h2>Jobs by location</h2>
        <ul>
          <li><a href="locations/canada/">Canada</a> (1)</li>
          <li><a href="locations/united-states/">United States</a> (3)</li>
        </ul>
        <p><a href="locations/">All locations</a></p>
      </section>
      <section>
        <h2>Jobs by category</h2>
        <ul>
          <li><a href="categories/clinical/">Clinical</a> (1)</li>
        </ul>
        <p><a href="categories/">All categories</a></p>
      </section>
      <!-- Additional sections for employment type, workplace, seniority -->
    </nav>
    <div id="jobs">
      <article>
        <h2><a href="accessibility-sample-job.html">Registered Nurse, Night Shift</a></h2>
        <p>Acme Health</p>
        <p>Springfield, Illinois, United States</p>
        <p>Full-time</p>
        <time datetime="2026-01-01T00:00:00Z">Jan 1, 2026</time>
      </article>
      <nav aria-label="Job pages"><span>Page 1 of 1</span></nav>
    </div>
  </div>
  <!-- When talent community is enabled, a <p class="talent-community"> follows the div above -->
  <script src="search/.../jobsearch.js" defer></script>
</main>
```

## 2. Facet directory (`/jobs/locations/`, `/jobs/categories/`, etc.)

```html
<main>
  <h1>Jobs by location</h1>
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <ol>
      <li><a href="../">All jobs</a></li>
      <li aria-current="page">Jobs by location</li>
    </ol>
  </nav>
  <ul>
    <li>
      <a href="canada/">Canada</a> (1)
      <ul>
        <li><a href="canada/ontario/">Ontario</a> (1)</li>
      </ul>
    </li>
    <li>
      <a href="united-states/">United States</a> (3)
      <ul>
        <li><a href="united-states/illinois/">Illinois</a> (2)</li>
      </ul>
    </li>
  </ul>
</main>
```

## 3. Job detail page (`/jobs/<id>.html`, rendered via `job.html`)

```html
<main>
  <a href="./">All jobs</a>
  <h1>Registered Nurse, Night Shift</h1>
  <p>Acme Health</p>
  <p>Springfield, Illinois, United States</p>
  <dl class="facts">
    <dt>Employment type</dt><dd>Full-time</dd>
    <dt>Posted</dt><dd><time datetime="2026-01-01">Jan 1, 2026</time></dd>
    <dt>Start date</dt><dd><time datetime="2026-02-02">Feb 2, 2026</time></dd>
    <dt>End date</dt><dd><time datetime="2027-02-01">Feb 1, 2027</time></dd>
  </dl>
  <!--snaphop:description-->
  <p>Care for patients on a busy ward.</p>
  <ul><li>Three nights a week</li><li>Full training</li></ul>
  <!--/snaphop:description-->
  <section>
    <h2>Requirements</h2>
    <p><strong>Employment type:</strong> Full-time</p>
    <p><strong>Seniority:</strong> Mid</p>
    <p><strong>Workplace:</strong> On-site</p>
    <p><strong>Compensation:</strong> USD 72000–86000 per year</p>
    <p><strong>Work authorization:</strong> can employ in US; no sponsorship</p>
    <p><strong>Skills:</strong> Patient care, Triage</p>
    <p><strong>Languages:</strong> EN (professional)</p>
    <p><strong>Education:</strong> Associate</p>
  </section>
  <a class="button" href="https://careers-apply.acme.com/apply/accessibility-sample-job">Apply</a>
  <section class="apply-form" id="apply" aria-labelledby="apply-form-title">
    <h2 id="apply-form-title">Apply for Registered Nurse, Night Shift</h2>
    <!-- In production on embed-capable domains, an <iframe> is inserted here alongside the fallback link -->
    <p data-snaphop-apply-link>
      <a class="button" href="https://careers-apply.acme.com/apply/accessibility-sample-job">Apply on our application page</a>
    </p>
  </section>
  <section class="share" aria-labelledby="share-title">
    <h2 id="share-title">Share this job</h2>
    <ul data-copy-link="https://careers.acme.com/jobs/accessibility-sample-job.html">
      <li><a href="https://www.linkedin.com/sharing/share-offsite/?url=..." rel="noreferrer">Share on LinkedIn</a></li>
      <li><a href="https://x.com/intent/post?url=..." rel="noreferrer">Share on X</a></li>
      <li><a href="https://www.facebook.com/sharer/sharer.php?u=..." rel="noreferrer">Share on Facebook</a></li>
      <li><a href="mailto:?subject=..." rel="noreferrer">Share by email</a></li>
    </ul>
  </section>
  <p><a href="accessibility-sample-job.md">Read as Markdown</a></p>
</main>
```

## 4. Application form (`/apply/<id>` and embedded `body[data-apply-embed]`)

```html
<main>
  <h1>Apply for Registered Nurse, Night Shift</h1>
  <div id="application-form" data-job-id="accessibility-sample-job" ...>
    <!-- Rendered client-side by /assets/apply.js:
         <form> with #form-errors, <label>, <fieldset>/<legend>, <input>, <select>, <textarea>,
         [aria-invalid="true"], [role="alert"], <button type="submit">, <button type="button"> -->
  </div>
  <noscript>This application form requires JavaScript for secure document uploads.</noscript>
  <script type="module" src="/assets/apply.js"></script>
</main>
```

When embedded via `{{job.applyForm}}` or `?embed=1`, the iframe document uses your layout's `<head>` stylesheet on
`<body data-apply-embed>` **without** your header, footer, or `.page` wrapper. Always duplicate your form selectors for
both `.page` and `body[data-apply-embed]`, as [`starter/static/site.css`](../starter/static/site.css) and every theme in
[`gallery/`](../gallery/) do.

## 5. Not found (`/404.html`)

```html
<main>
  <h1>Page not found</h1>
  <p>There is no page at this address. The role may have closed, or the link may be out of date.</p>
  <ul>
    <li><a href="jobs/">See all jobs</a></li>
    <li><a href="./">Go to the home page</a></li>
  </ul>
</main>
```
