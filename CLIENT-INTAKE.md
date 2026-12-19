# Employer Career Site Intake Checklist

Send this checklist to the employer before starting design, then paste the filled-in version into Claude Code, Codex,
or another AI tool alongside [`BRIEF.md`](BRIEF.md).

## 1. Brand & visual assets

- **Company display name:** (as it should appear in `<title>`, header and footer)
- **Primary language & direction:** (e.g. `en`, `fr`, `de`, `ja`, `ar` + `dir="rtl"`)
- **Logo (SVG):** light background version, plus dark background version if needed
- **Favicon (SVG or ICO):**
- **Color palette:** background, surface, primary text, muted text, primary accent, accent hover (all text must meet WCAG 2.2 AA 4.5:1 contrast)
- **Typography:** font families and weights (provide licensed `.woff2` files, or open-source font names to bundle via Fontsource — no Google Fonts CDN links)
- **Photography & illustrations:** approved PNG/WebP/JPEG/SVG files (plus alt text and open-graph share image if desired)
- **Starting direction:** start from `starter/`, restyle a [`gallery/`](gallery/) theme (which one?), or match an attached mockup/brand guide

## 2. Hosting & URLs

- **Career site public URL:** (e.g. `https://careers.acme.com/` or subpath `https://acme.com/careers/`)
- **Apply hostname:** (usually `https://careers-apply.acme.com` — confirm if different or still on SnapHop's address)
- **Main corporate site URL:** (optional link in header/footer)
- **Privacy notice URL:** (usually on the employer's main website)

## 3. Job Robot features enabled

- **Careers Assistant (`/assist/` on apply hostname):** Yes / No
  - If Yes, confirm the employer's privacy notice includes the *Careers assistant* wording from [`BRIEF.md`](BRIEF.md#privacy-wording-for-the-assistant).
- **Job Alerts (`/alerts/` on apply hostname):** Yes / No
  - If Yes, confirm the employer's privacy notice includes the *Job alerts* wording from [`BRIEF.md`](BRIEF.md#privacy-wording-for-job-alerts) and storage jurisdiction (EU or US).
- **Embedded application form (`{{job.applyForm}}` on job pages):** Yes / No
- **Talent Community:** Yes / No

## 4. Pages & copy

- **Home page (`/`) copy:** headline, intro, value propositions, stats, testimonials
- **Employer-editable text (`{{words.KEY}}`, up to 12):** which short strings should the employer be able to edit on the SnapHop dashboard without a new package?
- **Additional content pages:** (e.g. `/about/`, `/benefits/`, `/teams/`, `/engineering/`, `/early-careers/`)
- **Navigation links:** exact header and footer items

## 5. Analytics, media & third-party hosts

- **Analytics / Tag Manager:** None / GTM / GA4 / Other (provide container/measurement ID only if the employer approves putting it in `js/tracking.js`)
- **Conversion tracking on `/applied.html`:** Yes / No (see [`guides/analytics-and-consent.md`](guides/analytics-and-consent.md))
- **Consent banner:** None / OneTrust / Cookiebot / Other (provide required script/connection hosts)
- **Video or audio hosting:** external CDN origin (video/audio files cannot be bundled inside the ZIP)

## 6. Deployment credentials (keep out of chat)

Ask an owner or admin of the employer's workspace on [dash.snaphop.ai](https://dash.snaphop.ai) for:
- **Workspace ID:** `ws_...` (from the dashboard URL after `/w/`)
- **Site slug:** (shown under the site's name on Career Sites > **Sites**)
- **Designer API key:** created under **Credentials > New key** with role **Designer** and scope **Upload site packages** (store in terminal env vars `JOBROBOT_API`, `JOBROBOT_SITE`, `JOBROBOT_TOKEN`, never in files or chat)
