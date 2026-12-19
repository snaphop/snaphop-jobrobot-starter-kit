# Self-Hosting WOFF2 Fonts with Fontsource

Job Robot site packages cannot load Google Fonts or external font CDNs: every font must be a `.woff2` file inside the
package, loaded by `@font-face` with a relative `url()` from your stylesheet (see [`BRIEF.md`](../BRIEF.md#files-and-paths)).

## Quick recipe using Fontsource

Install the Fontsource package in a temporary folder **outside** `package/` and copy only the subsets and weights you
actually use (typically `latin` — plus `latin-ext` for European languages — so you stay well under the 500-file and
20 MiB limits):

```sh
mkdir -p /tmp/font-fetch && cd /tmp/font-fetch
npm init -y
npm install @fontsource/plus-jakarta-sans

# Copy only the latin WOFF2 weights you need into your package
mkdir -p /path/to/your-project/package/static/fonts
cp node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff2 \
   /path/to/your-project/package/static/fonts/plus-jakarta-sans-400.woff2
cp node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff2 \
   /path/to/your-project/package/static/fonts/plus-jakarta-sans-600.woff2
cp node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2 \
   /path/to/your-project/package/static/fonts/plus-jakarta-sans-700.woff2
```

Keep font license files (such as `OFL.txt`) **outside** `package/`: `.txt` files are refused inside a site package.

## Wiring `@font-face` in `static/site.css`

Use paths relative to `static/site.css`:

```css
@font-face {
  font-family: "Plus Jakarta Sans";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("fonts/plus-jakarta-sans-400.woff2") format("woff2");
}

@font-face {
  font-family: "Plus Jakarta Sans";
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url("fonts/plus-jakarta-sans-600.woff2") format("woff2");
}

@font-face {
  font-family: "Plus Jakarta Sans";
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url("fonts/plus-jakarta-sans-700.woff2") format("woff2");
}
```

Optionally preload your primary heading or body weight in `layout.html` and content pages:

```html
<link rel="preload" href="/static/fonts/plus-jakarta-sans-700.woff2" as="font" type="font/woff2" crossorigin>
```

## Tips for staying lean

- Stick to **2–4 weights** per family (e.g. 400, 600, 700) rather than bundling every weight from 100 to 900.
- If you already use one of the fonts shipped in [`gallery/`](../gallery/) (Inter, Archivo, Manrope, Sora, Fraunces,
  Lexend, Plus Jakarta Sans, Space Grotesk, Source Serif 4, IBM Plex Mono, and more), you can copy its `.woff2` files
  directly — their OFL licenses are in [`font-licenses/`](../font-licenses/).
