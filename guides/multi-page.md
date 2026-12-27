# Maintaining Multi-Page Career Sites (Shared Header & Footer)

A Job Robot site package is plain static HTML with no server-side includes, so `layout.html` and every content page
(`index.html`, `about/index.html`, `benefits/index.html`, etc.) each contain the full `<header>` and `<footer>`.

For a 1–3 page site, editing those files directly is simplest. For larger employer sites (5–15+ pages), keeping
navigation and footer links in sync across every file is easier with a tiny local sync script **outside** `package/`.

## Pattern: `partials/` + `sync-chrome.mjs`

Keep a `partials/header.html` and `partials/footer.html` beside `package/` (never inside `package/`), and wrap the
header and footer in every HTML file inside `package/` with HTML comment markers:

```html
<!-- partial:header -->
<header class="site-header">...</header>
<!-- /partial:header -->
```

```html
<!-- partial:footer -->
<footer class="site-footer">...</footer>
<!-- /partial:footer -->
```

Then run a zero-dependency Node script whenever you update `partials/header.html` or `partials/footer.html`:

```js
// sync-chrome.mjs (lives at your project root, beside package/)
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const header = readFileSync("partials/header.html", "utf8").trim();
const footer = readFileSync("partials/footer.html", "utf8").trim();

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    // layout.html keeps its own header and footer (see below); job.html has none.
    else if (entry.name.endsWith(".html") && !["job.html", "layout.html"].includes(entry.name)) files.push(full);
  }
  return files;
}

for (const file of walk("package")) {
  const before = readFileSync(file, "utf8");
  const after = before
    .replace(/<!-- partial:header -->[\s\S]*?<!-- \/partial:header -->/, `<!-- partial:header -->\n${header}\n<!-- /partial:header -->`)
    .replace(/<!-- partial:footer -->[\s\S]*?<!-- \/partial:footer -->/, `<!-- partial:footer -->\n${footer}\n<!-- /partial:footer -->`);
  if (after !== before) {
    writeFileSync(file, after);
    console.log(`updated ${file}`);
  }
}
```

Run `node sync-chrome.mjs` after editing a partial. Because `package/` still holds plain static HTML, `dev.mjs`,
`./site-package check`, and `./site-package pack` work unchanged.

Two things stay by hand:

- **`layout.html`.** Its footer holds the layout's own slots, such as `{{jobAlerts}}` and `{{pageViews}}`. A content
  page receives none of them, and one copied into a content page is published as written. So keep them out of the
  partials, which the script skips the layout for, and copy any other change to the header or footer into
  `layout.html` yourself.
- **The current page.** The header is copied as it is, so a partial can't mark which page is open. Leave
  `aria-current="page"` out of the partial, and add it to the page's own link after each sync if you use it.
