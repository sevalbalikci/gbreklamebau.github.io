# Content templates

How to add a blog post, a service page or images. After any change run
`npm run build` (and `npm run images` for new photos), then `npm run check`.

## New images

1. Copy the original photo into `image-originals/` (any size, JPG/PNG).
2. Add an entry to `content/images.json`:

   ```json
   { "slug": "leuchtbuchstaben-firma-ort", "src": "reklamebau/datei.jpg",
     "alt": "Beleuchtete Einzelbuchstaben der Firma X an der Fassade", "og": false }
   ```

   - `slug`: lowercase, hyphens, says what is in the photo. It becomes the
     file name (`/assets/img/<slug>-640.webp`, `-960`, `-1600`).
   - `alt`: describes the photo in one sentence. No keyword lists.
   - `og: true` also makes a 1200×630 share image (`/assets/img/og/<slug>.jpg`).
3. `npm run images`. Photos with the folder `metalltechnik/` go into the
   Metalltechnik gallery, all others into Werbetechnik.

Use an image in a hand-written page:

```html
<!-- @img leuchtbuchstaben-firma-ort sizes="(min-width: 900px) 50vw, 100vw" -->
<!-- @end -->
```

Options: `class="…"`, `alt="…"` (override), `priority` (above the fold: no
lazy loading, high fetch priority), `decorative` (empty alt).

## New blog post

1. Copy an existing post, e.g. `blog/led-vs-traditionell.html`, to
   `blog/<slug>.html`. Keep the marker blocks (`@head`, `@header`, `@hero`,
   `@post-meta`, `@post-related`, `@cta`, `@footer`) and replace the article
   body between them.
2. Add an entry to `content/pages.mjs`:

   ```js
   {
     file: "blog/<slug>.html",
     path: "/blog/<slug>",
     schema: "post",
     published: "YYYY-MM-DD",
     updated: "YYYY-MM-DD",
     readingTime: 5,                       // minutes
     headline: "Kurzer Titel für Karten",
     title: "Keyword-Titel | G & B Reklamebau",   // ≤ 60 characters
     description: "120–160 Zeichen …",
     excerpt: "Ein, zwei Sätze für die Blog-Übersicht.",
     image: "<image-slug>",
     services: ["leuchtbuchstaben"],       // service slugs to link at the end
     hubs: ["/werbetechnik"],              // optional
   }
   ```

3. `npm run build`. The post appears on `/blog`, in the sitemap and in
   `llms.txt`.

Writing rules: one H1 (from the hero); H2 per question a customer would ask;
answer in the first sentence under each H2; link to the matching service page
with a descriptive anchor ("Leuchtkästen nach Maß"), not "hier"; only facts
the owner confirmed; when you change a post substantially, set `updated`.

## New service page

Add an object to `content/services.mjs` (copy an existing one). Required:

| Field | Notes |
| --- | --- |
| `slug`, `group` | `group` is `werbetechnik` or `metalltechnik` (hub + nav) |
| `keyword`, `title`, `description` | limits as above |
| `navLabel`, `teaser` | footer/menu label, card text on the hub page |
| `eyebrow`, `h1`, `lede` | lede: business, service, area in full words |
| `heroImage`, `ogImage` | image slugs (`ogImage` needs `og: true`) |
| `serviceType` | schema.org `serviceType` text |
| `intro` | `{ h2, paragraphs: [ … ] }`, first paragraph = direct answer |
| `offer` | `{ h2, items: [{ title, text }, …] }` |
| `gallery` | `{ h2, images: [slugs] }`, at least 3 own project photos |
| `faq` | key of a set in `content/faqs.mjs` (create one, 4–6 questions) |
| `related` | `{ services: [slugs], posts: [paths] }` |
| `price` | `{ from: null, unit, note }`; leave `from: null` until approved |
| `process` | optional, custom steps; otherwise the standard four |

Then add the new URL to the hub page (`@services` block picks it up
automatically) and run the build. Every service page must have its own text,
photos and FAQ. Do not create pages that only change a city name.

## FAQ sets

`content/faqs.mjs` exports named sets: `{ q, a }` where `a` is HTML (links
allowed, clean URLs only). The same set drives the visible accordion and the
FAQPage schema, so they never drift apart.

## English version

Every new German page should get an English twin:

- **Image:** add the English alt text under the same slug in
  `content/en/images.json` (the build fails without it).
- **Blog post:** copy the German post to `en/blog/<english-slug>.html`, set
  `<html lang="en">`, translate the text outside the marker blocks, link to
  `/en/...` pages only, and add an entry to `content/en/pages.mjs` with
  `de: "/blog/<german-slug>"`.
- **Service page:** add an entry to `content/en/services.mjs` with
  `de: "<german-slug>"`; the gallery can reuse the German list with
  `photos("<german-slug>")`.
- **FAQ:** add the translated set under the same key in `content/en/faqs.mjs`.

Run `npm run build`: it warns about German pages that still have no English
version.

