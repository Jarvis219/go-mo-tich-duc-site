# Gõ Mõ Tích Đức · Merit Tap — site

Astro site for the Gõ Mõ Tích Đức iOS app: landing page, holiday calendar, support and privacy policy, in Vietnamese (`/`) and English (`/en/`).

Live: https://go-mo.jarvistran.com (Vercel). The old address, https://jarvis219.github.io/go-mo-tich-duc-site/, redirects there.

## Commands

```sh
pnpm install
pnpm dev       # local server
pnpm build     # static site in dist/, then scripts/check-dist.mjs (links, images, one h1, canonical, hreflang)
pnpm check     # type check
```

Pushing `main` deploys the site on Vercel. It also runs `.github/workflows/pages.yml`, which publishes the redirect pages made by
`scripts/build-redirects.mjs` to GitHub Pages (Pages source: "GitHub Actions"). Keep them: the app and the App Store listing link to the
old address. The domain is set in `astro.config.mjs`, `public/robots.txt` and `scripts/build-redirects.mjs`.

## Where things are

- `src/data/` — all copy: `home.ts` (page text, web shop prices, everything the page script says), `support.ts`, `privacy.ts`,
  `holidays.ts` (holiday dates and the `/ngay-le/`, `/en/holidays/` page), `seasons.ts` (the seasonal dress), `site.ts` (links, header/footer text, the policy's effective date).
- `src/components/` — `Home`, `Support`, `Privacy`; `src/layouts/Base.astro` holds the head: canonical, hreflang, Open Graph, JSON-LD.
- `src/scripts/` — the tappable fish, shop and calendar (`home.ts`), and the lunar calendar (`lunar.ts`, same algorithm as the app).
- Seasonal dress: while a holiday's sale is on (same windows as the app), a small inline script in `Base.astro` sets `data-season` on
  `<html>` and the page takes that set's background, mõ, costume, effect and sound. Preview any of them with `?le=tet`, `?le=christmas`…
  (keys are in `src/data/holidays.json`). The table covers this year and the next three: rebuild at least once a year.
- `python3 scripts/import_holidays.py` (Pillow, ffmpeg) rebuilds `holidays.json`, the set pictures and the sounds from the app repo.
- `src/styles/global.css` — design tokens and all styles. Fonts (Phudu, Charm, Be Vietnam Pro) are self-hosted from `@fontsource`.
- `public/assets/video/` — web copies of the app trailer and their posters, made by `bash scripts/import_trailer.sh` (needs ffmpeg and the rendered trailers).
- `public/assets/` — images, built by `python3 scripts/build_assets.py` from the app repo (`APP_DIR`, default `../go-mo-tich-duc`),
  the generated originals (`ART_DIR`) and simulator screenshots (`SHOTS_DIR`); `shots/*-watch.webp` come from the app's `trailer/scripts/watch_shots.sh`.

## Rules

- Keep `/privacy/` and `/support/`: the App Store listing and the app open them, with `#vi` or `#en`. `#en` redirects to the English page.
- Numbers (33 badges, 540 oracles, x2/x3 days) must match the app.
- Never joke about Buddha, monks or scripture; the joke is on office life.
- No analytics, cookies or third-party requests: the page promises "no tracking".
