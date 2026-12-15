# raymond.sg

Personal site for Raymond Lin (Singapore). Static Astro site: one home page today, project case studies and a writing section later.

## Commands
- `npm run dev`: local dev server
- `npm run build`: production build to `dist/`
- `npm run check`: Astro and TypeScript checks
- `npm test`: Playwright smoke tests (desktop and phone); builds must pass these
- `npm run cnet`: refresh `src/data/cnet.json` from CNET Download
- `npm run og`: regenerate the share image `public/og.png` from `src/data/site.ts`
- `npm run songs`: refresh `src/data/lyricsdecode.json` (song count) from Lyrics Decode's sitemap (works from a Claude session; GitHub's servers are blocked)

## Where things live
- Projects: one Markdown file per project in `src/content/projects/` (schema in `src/content.config.ts`). Order with `order`. Screenshots in `src/assets/projects/`.
- Tools & platforms list: `src/data/tools.ts`
- Enterprise work: `src/data/enterprise.ts`. Four cards by area (business systems, ITSM and DevOps, security, analytics), each one short "I..." sentence plus two or three bullets; no role line, no tools line, each system named once. The file's header comment records what Raymond did and did not do (reviews vendors' designs; plans security scans that others run and fixes findings with each system's vendor); keep the wording within it. No employer names, dates, counts of users or markets, or exact figures.
- Privacy page: `src/pages/privacy.astro` (update it if analytics, hosting or data retention change)
- Site name, email, helpers (`floorLabel`, `shortDate`): `src/data/site.ts`
- Figures on project cards, all updated by hand once a month: `.github/workflows/figures-reminder.yml` opens the issue "Update download figures" on the first of every month. There is no weekly job: CNET, Softpedia and Lyrics Decode (Cloudflare Bot Fight Mode, free plan, cannot be skipped) all block GitHub's servers.
  - MD5 & SHA Checksum Utility: `src/data/cnet.json` (CNET downloads and rank, Softpedia downloads), updated by hand each month. Read the CNET product page through the Bright Data MCP (`web_fetch`, "Total Downloads"); the category page for the rank usually returns a JavaScript challenge, so keep `categoryRank` and `lastChecked` unless the rank was actually read. Softpedia blocks bots; Raymond supplies that figure.
  - Lyrics Decode: `src/data/lyricsdecode.json` (song pages in its sitemap, shown as "400+ songs explained" with a Last checked date). Run `npm run songs` from the session.
- Styles: Tailwind 3 (`tailwind.config.cjs`) plus component classes in `src/styles/global.css` (`.muted`, `.accent-text`, `.eyebrow`, `.work-card`, `.chip`, ...)
- Hosting: Cloudflare Worker `raymond-sg`, connected to GitHub; every push to `main` deploys, other branches get preview links. Config in `wrangler.jsonc` (see README)
- Original design reference: `docs/design-reference.html`
- Open work: `BUILD-TASKS.md`

## Content rules (from Raymond; keep these)
- No em dashes or en dashes in any visible text. Use commas, colons, full stops or parentheses. A test enforces this.
- No contractions in visible text: "I have", "does not", "cannot", not "I've", "doesn't", "can't". A test enforces this.
- Do not name employers or describe work history. Talk about technology, platforms and projects instead.
- No figures that go stale: no "16+ years", no years of experience, no "currently". Counts are rounded-down floors that stay true as they grow ("800,000+", "120,000+").
- No job-hunting status ("open to roles"), no citizenship or work-pass details, no LinkedIn or GitHub links. Email is the only contact.
- Only list tools Raymond has used hands-on and could discuss in an interview. No "exposure" markers.
- Tone: first person, plain and specific, not résumé-speak. Avoid buzzwords like "sovereign", "synergy", "mandates".
- Never invent metrics, latencies, ratings or user counts. If a number isn't real, leave it out.

## Design rules
- Light and dark themes (class strategy on `<html>`, system default, remembered in localStorage).
- Text contrast at least 4.5:1 in both themes; light-mode accent text uses `#C2410C`, dark uses `#FB923C`.
- Touch targets at least 44px. No horizontal scroll at 390px wide.
- Fonts are self-hosted with Fontsource (Plus Jakarta Sans, Newsreader italic, JetBrains Mono). Do not add Google Fonts links.

## Analytics
GA4 loads only when `PUBLIC_GA4_ID` is set. Links with `data-track` send GA4 events (`outbound`, `download`, `contact`).

## Git
Small, focused commits. Do not push directly to `main` without the CI passing locally (`npm run check && npm run build && npm test`).
