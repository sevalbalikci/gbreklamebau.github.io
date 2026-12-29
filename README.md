# G & B Reklamebau website

Static site for https://gbreklamebau.com, hosted on Vercel. Plain HTML/CSS/JS,
generated in place by a zero-dependency Node script.

```bash
npm run build    # update pages, sitemap.xml, robots.txt, llms.txt
npm run check    # verify only (exit 1 on problems)
npm run images   # convert image-originals/ to WebP (Python 3 + Pillow), then build
npm run serve    # preview on http://localhost:8000
```

The site is German with a full English version under `/en/` (content in
`content/en/`, markup in `partials/en/`; see `docs/SEO.md`).

Edit content in `content/`, shared markup in `partials/`, then run the build
and commit the generated HTML. Details:

- `docs/SEO.md`: structure, checks, structured data, switches, redirects
- `docs/CONTENT-TEMPLATES.md`: adding posts, service pages and images
- `docs/TRACKING.md`: GTM, consent, dataLayer events, GA4/Ads setup
- `worker/`: Cloudflare Worker for the quote form (`/api/quote`)

Folders not deployed are listed in `.vercelignore`.
