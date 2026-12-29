# Inaviator Compliance

Static site for Inaviator Compliance, a division of Inaviator LLC. The site explains 14 CFR Part 5 SMS documentation for Part 135 operators and emails Free SMS Gap Audit requests.

Contact on the site is email only: `London@inaviatorcompliance.com`.

## Render Static Site

| Setting | Value |
| --- | --- |
| Build command | `npm ci && npm run build` |
| Publish directory | `out` |

`npm run build` runs `next build` and writes the static site to `out/`.

Set the build-time environment variable `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to the Web3Forms access key. The gap audit form reads that key in the browser and emails each submission to `London@inaviatorcompliance.com`. Until the key is set, a completed form shows an error with a prefilled email link.

## Local development

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — local server
- `npm run build` — static export to `out`
- `npm run typecheck` — TypeScript check
- `npm run lint` — ESLint
