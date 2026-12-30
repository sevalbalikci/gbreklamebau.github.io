# SEO and AI search: how this site works

Static HTML on Vercel (`cleanUrls`), behind Cloudflare. Canonical host:
`https://gbreklamebau.com` (no www, no `.html`, no trailing slash).

## Build

```bash
npm run build     # node scripts/build.mjs: rewrites marked blocks, writes sitemap/robots/llms
npm run check     # same, but only reports; exits 1 if a page would change or a check fails
npm run images    # python3 scripts/images.py (needs Pillow), then build
npm run serve     # local preview on http://localhost:8000
```

Run `npm run build` after every content change and commit the generated HTML.
Vercel serves the files as they are; there is no build step on Vercel.

## Where things live

| What | File |
| --- | --- |
| Business facts (NAP, hours, owner, VAT, social profiles, GTM ID, switches) | `content/site.mjs` |
| Title, description, H1, lede, hero, dates for hand-written pages | `content/pages.mjs` |
| Service pages (generated whole) | `content/services.mjs` |
| FAQ sets (visible FAQ + FAQPage schema) | `content/faqs.mjs` |
| Image list: slug, source file, alt text, OG crop | `content/images.json` |
| Header, footer, CTA, form, sticky bar | `partials/*.html` |
| Generator | `scripts/build.mjs` |

### English version (`/en/`)

The site is bilingual. German is the main language (`/`, x-default), English
lives under `/en/` with English URLs (`/en/signage`, `/en/illuminated-letters`,
`/en/contact` …).

| What | File |
| --- | --- |
| English page data (title, description, H1, `de:` = German counterpart) | `content/en/pages.mjs` |
| English service pages (generated whole into `en/`) | `content/en/services.mjs` |
| English FAQ sets | `content/en/faqs.mjs` |
| English alt texts (same slugs as `content/images.json`) | `content/en/images.json` |
| English header, footer, CTA, form, sticky bar | `partials/en/*.html` |
| Every string the build itself writes (labels, schema names) | `TEXT` in `scripts/build.mjs` |

The `de:` field of each English page pairs it with its German page. From that
pairing the build writes the `hreflang` links (de, en, x-default → German),
`og:locale:alternate`, the sitemap alternates and the language button in the
header (“English” / “Deutsch”, which leads to the matching page). The build
warns when a German page has no English version, and fails when an image has
no English alt text or a page links into the other language by mistake.

The English legal pages (`/en/imprint`, `/en/privacy`, `/en/terms`) are
convenience translations marked as such; the German versions are binding.
Change the German text first, then the English one. The scripts
(`assets/js/*.js`) and the Worker read `<html lang>` / the form's `lang`
field and answer in English on English pages.

Hand-written pages contain marker blocks: `<!-- @name args -->…<!-- @end -->`.
The build replaces only what sits between the markers. Everything outside them
is hand-written and stays untouched. Do not edit inside a marker block by hand.

Generated in full (do not edit): `leuchtbuchstaben.html`, `leuchtkasten.html`,
`firmenschilder.html`, `fensterbeschriftung.html`, `gelaender.html`, the five
English service pages in `en/`,
`sitemap.xml`, `robots.txt`, `llms.txt`.

## What the build checks

- Title at most 60 characters, keyword part (before ` | `) at most 47
- Meta description 120 to 160 characters
- Exactly one `<h1>` and one `<main>` per page
- Every internal link resolves to a page or file; no `.html` links
- Every `srcset` file exists
- Marker count is the same before and after rewriting (a file is left as it
  was if not)

## Structured data

One JSON-LD `@graph` per page, connected by `@id`:

- `#business` LocalBusiness: NAP, geo, hours,
  areaServed, sameAs, founder → `#founder` Person
- `#website` WebSite, publisher `#business`
- Per page: WebPage / CollectionPage / ContactPage / FAQPage, BreadcrumbList
- Service pages: Service with provider `#business`
- FAQ sets: FAQPage, built from the same data as the visible FAQ
- Blog: Blog + BlogPosting (author and publisher `#business`, datePublished, dateModified)

No ratings, reviews or prices are marked up. Prices appear (as text and in
`Offer`) only when `site.showPrices` is `true` **and** a service has
`price.from` set.

## Switches in `content/site.mjs`

| Key | Default | Effect |
| --- | --- | --- |
| `gtmId` | `""` | Empty: no GTM, no consent banner, no cookie link. Set `GTM-XXXXXXX` to enable (see `docs/TRACKING.md`). |
| `showPrices` | `false` | Shows "ab … €" on service pages with `price.from`. |
| `allowAiTraining` | unset (allowed) | `false` disallows GPTBot, Google-Extended, CCBot, Applebot-Extended etc. Search and answer bots (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot…) stay allowed. |
| `sameAs` | Facebook | Add the Google Business Profile URL and directory listings here. |

## Redirects (vercel.json)

301: `/products(.html)` → `/werbetechnik`, `/services(.html)` → `/werbetechnik`
(the old "Leistungen" page covered planning and installing signs),
`/contact(.html)` → `/kontakt`,
`/index(.html)` → `/`. Vercel's `cleanUrls` sends every other `*.html` URL to
its clean form.

## House rules

- No invented testimonials, clients, reviews, awards, certifications or
  figures. Stats on the site (15+, 500+, 1000+, "ab 7 Werktagen") were
  confirmed by the owner.
- No pages that only swap the city or the product name (doorway pages).
- First sentence of every page names the business, the service and the area
  in full words.
- Alt text describes the photo; it does not list keywords.
- Images removed at the owner's request (Cashy, MK Cars) are kept in
  `image-originals/removed-by-owner/`; never re-add them.
