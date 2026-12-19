# Analytics, Conversion Pixels, and Consent Cookbook

Job Robot lets employers count applications and run analytics under an explicit, employer-approved host policy declared
in `package.json` (see [`BRIEF.md`](../BRIEF.md#counting-applications)).

## 1. Load Google Tag Manager without `allowInlineScripts`

The standard GTM snippet is an inline `<script>`, which would require `"allowInlineScripts": true` in `package.json`
and surface an extra security warning to the employer at activation. Instead, put the loader in an external file
`js/tracking.js` inside your package:

```js
// package/js/tracking.js
(function (w, d, s, l, i) {
  w[l] = w[l] || [];
  w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
  var f = d.getElementsByTagName(s)[0];
  var j = d.createElement(s);
  j.async = true;
  j.src = "https://www.googletagmanager.com/gtm.js?id=" + i;
  f.parentNode.insertBefore(j, f);
})(window, document, "script", "dataLayer", "GTM-XXXXXXX");
```

Replace `GTM-XXXXXXX` with the employer's container ID **only** when the employer asks you to include it. Load it with
`<script src="/js/tracking.js" defer></script>` on content pages, and declare it as `"trackingScript": "js/tracking.js"`
in `package.json` so it also runs on `/applied.html` after `/js/applied.js` pushes:

```js
{ event: "job_application_submitted", job_id: "..." }
```

In Google Tag Manager, create a **Custom Event** trigger matching `job_application_submitted` and fire your GA4,
LinkedIn, Meta, or Indeed conversion tags from it — respecting the employer's consent state.

## 2. Common `hosts` allowlists for `package.json`

Every external origin must be lower-case `https://` with no path (at most 20 per kind). Only declare the hosts you
actually use:

```json
{
  "schemaVersion": 1,
  "name": "Acme careers site by Your Agency, v1.0",
  "trackingScript": "js/tracking.js",
  "hosts": {
    "scripts": [
      "https://www.googletagmanager.com"
    ],
    "connections": [
      "https://www.google-analytics.com",
      "https://*.analytics.google.com",
      "https://*.google-analytics.com"
    ],
    "images": [
      "https://www.google-analytics.com"
    ]
  }
}
```

Additional origins to add **only if the employer uses them**:

| Stack | `scripts` | `connections` | `images` / `frames` |
|---|---|---|---|
| **LinkedIn Insight Tag** | `https://snap.licdn.com` | `https://px.ads.linkedin.com` | `images`: `https://px.ads.linkedin.com` |
| **Meta Pixel** | `https://connect.facebook.net` | `https://www.facebook.com` | `images`: `https://www.facebook.com` |
| **YouTube (privacy-enhanced)** | — | — | `frames`: `https://www.youtube-nocookie.com` |
| **Vimeo embed** | — | — | `frames`: `https://player.vimeo.com` |
| **OneTrust** | `https://cdn.cookielaw.org` | `https://cdn.cookielaw.org`, `https://geolocation.onetrust.com` | — |
| **Cookiebot** | `https://consent.cookiebot.com` | `https://consentcdn.cookiebot.com` | `frames`: `https://consentcdn.cookiebot.com` |

## 3. Consent hygiene

- Never fire analytics or ad pixels before the visitor grants consent where required by the employer's jurisdiction.
- Remember that `layout.html` and `job.html` allow **no JavaScript at all**: consent banners and tracking scripts run
  on your content pages and (for `trackingScript`) on `/applied.html`.
- Never place candidate PII, emails, or receipt codes into `dataLayer` or analytics events.
