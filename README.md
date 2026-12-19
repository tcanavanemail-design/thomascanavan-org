# thomascanavan.org

Production static site for [thomascanavan.org](https://www.thomascanavan.org), built with Vite, React, and TypeScript.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The site is configured for Netlify (`netlify.toml`): `npm run build`, publish `dist`, and SPA fallback to `index.html`. Pull requests get automatic Deploy Previews once the GitHub repo is connected to Netlify.

## Content

Structured copy lives in:

- `src/data/profile.ts`
- `src/data/issues.ts`
- `src/data/calendar.ts`
- `src/data/seo.ts`

`npm run build` writes route-specific HTML, Open Graph tags, JSON-LD, and `sitemap.xml` after the Vite build. Social share cards live in `public/og/`.

Portrait, lantern logo, and testimony PDFs are stored under `public/images/` and `public/testimony/`. Favicon files live in `public/`.

## Forms

Contact and newsletter forms submit to Netlify Forms. After the first deploy, enable **Forms → Enable form detection** in the Netlify UI and redeploy.
