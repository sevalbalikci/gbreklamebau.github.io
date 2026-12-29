#!/usr/bin/env node
/**
 * Static build for gbreklamebau.com. No dependencies, Node 18+.
 *
 *   node scripts/build.mjs          write all pages, sitemap.xml, robots.txt, llms.txt
 *   node scripts/build.mjs --check  change nothing; exit 1 if a file is out of date
 *                                   or a check fails (use before every commit)
 *
 * How pages work
 * --------------
 * Hand-written pages (index.html, werbetechnik.html, blog/*.html, …) stay
 * normal HTML files that Vercel serves as they are. Inside them, regions
 * between markers are (re)written by this script:
 *
 *   <!-- @head -->…<!-- @end -->           whole <head> from content/pages.mjs
 *   <!-- @header -->…<!-- @end -->         partials/header.html (+ active nav)
 *   <!-- @footer -->…<!-- @end -->         partials/footer.html + mobile CTA bar
 *   <!-- @cta -->…<!-- @end -->            partials/cta.html
 *   <!-- @form -->…<!-- @end -->           partials/contact-form.html
 *   <!-- @hero -->…<!-- @end -->           subpage hero: breadcrumbs, eyebrow, H1, lede, photo
 *   <!-- @field h1 -->…<!-- @end -->       one field of the page entry, as HTML
 *   <!-- @img slug sizes="…" class="…" priority -->…<!-- @end -->
 *   <!-- @gallery images="a,b" | group="werbetechnik" -->…<!-- @end -->
 *   <!-- @faq set="home" -->…<!-- @end -->  visible FAQ (the JSON-LD uses the same data)
 *   <!-- @services group="werbetechnik" -->…<!-- @end -->  service cards
 *   <!-- @blog-list -->…<!-- @end -->      post cards from content/pages.mjs
 *   <!-- @post-meta -->…<!-- @end -->      published / updated / reading time
 *   <!-- @post-related -->…<!-- @end -->   links to the matching service pages
 *
 * Edit the text outside the markers freely. Text inside is overwritten.
 * Service pages (content/services.mjs) are generated whole.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

import { site } from "../content/site.mjs";
import { pages as handPages } from "../content/pages.mjs";
import { services } from "../content/services.mjs";
import { faqs } from "../content/faqs.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHECK = process.argv.includes("--check");
const images = JSON.parse(fs.readFileSync(path.join(ROOT, "content/images.generated.json"), "utf8"));

const problems = [];
const warnings = [];
const changed = [];
const fail = (msg) => problems.push(msg);
const warn = (msg) => warnings.push(msg);

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

function write(rel, content) {
  const file = path.join(ROOT, rel);
  const old = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
  if (old === content) return;
  changed.push(rel);
  if (!CHECK) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  }
}

const esc = (s) =>
  String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const attr = (s) => esc(String(s).replace(/\s+/g, " ").trim());
const stripTags = (html) =>
  String(html).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const abs = (p) => site.url + (p === "/" ? "/" : p);
const indent = (html, n) => html.split("\n").map((l) => (l ? " ".repeat(n) + l : l)).join("\n");

function hash(rel) {
  return crypto.createHash("sha1").update(fs.readFileSync(path.join(ROOT, rel))).digest("hex").slice(0, 8);
}
const asset = (rel) => `/${rel}?v=${hash(rel)}`;

const DATE_DE = new Intl.DateTimeFormat("de-AT", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const dateDe = (iso) => DATE_DE.format(new Date(iso + "T00:00:00Z"));

function fill(template, vars) {
  return template.replace(/\{\{(\w+)\}\}/g, (m, k) => {
    if (!(k in vars)) fail(`unknown template variable {{${k}}}`);
    return vars[k] ?? "";
  });
}

/* ------------------------------------------------------------------ */
/* Page list                                                           */
/* ------------------------------------------------------------------ */

const hubs = Object.fromEntries(handPages.filter((p) => p.schema === "hub").map((p) => [p.group, p]));

for (const s of services) {
  for (const key of ["slug", "group", "updated", "title", "description", "h1", "lede", "heroImage", "serviceType", "teaser"]) {
    if (!s[key]) fail(`services.mjs ${s.slug}: missing ${key}`);
  }
  if (!s.intro?.paragraphs?.length) fail(`services.mjs ${s.slug}: intro text required`);
  if (!(s.offer?.items?.length >= 3)) fail(`services.mjs ${s.slug}: at least 3 offer items required`);
  if (!(s.gallery?.images?.length >= 4)) fail(`services.mjs ${s.slug}: at least 4 gallery photos required`);
  if (!faqs[s.faq]?.length) fail(`services.mjs ${s.slug}: its own FAQ set is required`);
  if (!s.related) fail(`services.mjs ${s.slug}: related links required`);
  if (!hubs[s.group]) fail(`services.mjs ${s.slug}: unknown group ${s.group}`);
}

const servicePages = services.map((s) => ({
  ...s,
  file: `${s.slug}.html`,
  path: `/${s.slug}`,
  schema: "service",
  generated: true,
  faq: s.faq,
}));
const allPages = [...handPages, ...servicePages];
const byPath = Object.fromEntries(allPages.map((p) => [p.path, p]));
const posts = handPages
  .filter((p) => p.schema === "post")
  .sort((a, b) => (b.published + b.path).localeCompare(a.published + a.path));

function parentOf(page) {
  if (page.schema === "service") return hubs[page.group];
  if (page.schema === "post") return byPath["/blog"];
  return null;
}

function breadcrumbOf(page) {
  if (page.path === "/" || page.schema === "error") return [];
  const trail = [{ name: "Home", path: "/" }];
  const parent = parentOf(page);
  if (parent) trail.push({ name: parent.navLabel || stripTags(parent.h1), path: parent.path });
  trail.push({ name: page.navLabel || page.headline || stripTags(page.h1 || page.title), path: page.path });
  return trail;
}

/* ------------------------------------------------------------------ */
/* Images                                                              */
/* ------------------------------------------------------------------ */

function img(slug, opts = {}) {
  const meta = images[slug];
  if (!meta) {
    fail(`unknown image "${slug}" (add it to content/images.json and run python3 scripts/images.py)`);
    return "";
  }
  const src = (w) => `/assets/img/${slug}-${w}.webp`;
  const fallback = meta.widths.includes(960) ? 960 : meta.widths[meta.widths.length - 1];
  const parts = [
    `src="${src(fallback)}"`,
    `srcset="${meta.widths.map((w) => `${src(w)} ${w}w`).join(", ")}"`,
    `sizes="${opts.sizes || "(min-width: 900px) 33vw, 100vw"}"`,
    `width="${meta.width}"`,
    `height="${meta.height}"`,
    `alt="${opts.decorative ? "" : attr(opts.alt || meta.alt)}"`,
  ];
  if (opts.class) parts.push(`class="${opts.class}"`);
  if (opts.priority) parts.push('fetchpriority="high"', 'decoding="async"');
  else parts.push('loading="lazy"', 'decoding="async"');
  return `<img\n  ${parts.join("\n  ")}\n/>`;
}
const largest = (slug) => `/assets/img/${slug}-${images[slug]?.widths.at(-1)}.webp`;

function ogImageOf(page) {
  // Posts fall back to their lead photo when it has a share crop
  const slug = page.ogImage || (images[page.image]?.og ? page.image : null);
  if (slug) {
    if (!images[slug]?.og) fail(`${page.file}: ogImage "${slug}" needs "og": true in content/images.json`);
    return { url: `/assets/img/og/${slug}.jpg`, alt: images[slug]?.alt || "" };
  }
  return { url: site.defaultOgImage, alt: "G & B Reklamebau: Leuchtreklame und Metalltechnik aus Graz" };
}

/* ------------------------------------------------------------------ */
/* Structured data (one connected graph per page)                      */
/* ------------------------------------------------------------------ */

const ID = {
  business: `${site.url}/#business`,
  founder: `${site.url}/#founder`,
  website: `${site.url}/#website`,
};

function businessNode() {
  const offers = [...servicePages, hubs.metalltechnik, hubs.dienstleistungen].filter(Boolean).map((p) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: p.navLabel || p.serviceType, url: abs(p.path) },
  }));
  return {
    "@type": "LocalBusiness",
    "@id": ID.business,
    name: site.name,
    legalName: site.legalName !== site.name ? site.legalName : undefined,
    alternateName: site.alternateName,
    url: abs("/"),
    logo: { "@type": "ImageObject", url: site.url + site.logo, width: 512, height: 512 },
    image: [site.url + site.defaultOgImage, site.url + "/assets/img/og/leuchtbuchstaben-pizzeria-mirano-nacht.jpg"],
    description: byPath["/"].lede,
    email: site.email,
    telephone: site.phoneE164,
    vatID: site.vatID,
    founder: { "@id": ID.founder },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: site.hours.days, opens: site.hours.opens, closes: site.hours.closes },
    ],
    areaServed: site.areaServed,
    knowsLanguage: ["de"],
    sameAs: site.sameAs,
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Leistungen von G & B Reklamebau", itemListElement: offers },
  };
}

function faqItems(key) {
  const set = faqs[key];
  if (!set) return [];
  return set[0]?.items ? set.flatMap((c) => c.items) : set;
}

function graphFor(page) {
  const url = abs(page.path);
  const og = ogImageOf(page);
  const graph = [
    businessNode(),
    { "@type": "Person", "@id": ID.founder, name: site.owner, jobTitle: site.ownerRole, worksFor: { "@id": ID.business } },
    { "@type": "WebSite", "@id": ID.website, url: abs("/"), name: site.name, inLanguage: site.language, publisher: { "@id": ID.business } },
  ];
  const pageType = { contact: "ContactPage", blog: "CollectionPage", hub: "CollectionPage" }[page.schema] || "WebPage";
  const webpage = {
    "@type": pageType,
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    isPartOf: { "@id": ID.website },
    inLanguage: site.language,
    primaryImageOfPage: { "@type": "ImageObject", url: site.url + og.url },
  };
  if (page.updated) webpage.dateModified = page.updated;
  if (page.schema === "home" || page.schema === "contact") webpage.about = { "@id": ID.business };
  const crumbs = breadcrumbOf(page);
  if (crumbs.length) {
    webpage.breadcrumb = { "@id": `${url}#breadcrumb` };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
    });
  }
  graph.push(webpage);

  if (page.schema === "service" || (page.schema === "hub" && page.serviceType)) {
    const service = {
      "@type": "Service",
      "@id": `${url}#service`,
      name: stripTags(page.h1),
      serviceType: page.serviceType,
      description: page.lede,
      url,
      image: site.url + og.url,
      provider: { "@id": ID.business },
      areaServed: site.areaServed,
    };
    if (page.audience) service.audience = { "@type": "BusinessAudience", audienceType: page.audience };
    if (site.showPrices && page.price?.from) {
      service.offers = { "@type": "Offer", priceCurrency: "EUR", price: page.price.from, description: `ab € ${page.price.from} ${page.price.unit || ""}, ${page.price.note || ""}`.trim() };
    }
    graph.push(service);
    webpage.mainEntity = { "@id": `${url}#service` };
  }

  if (page.schema === "blog") {
    graph.push({
      "@type": "Blog",
      "@id": `${url}#blog`,
      name: "Ratgeber von G & B Reklamebau",
      url,
      inLanguage: site.language,
      publisher: { "@id": ID.business },
      blogPost: posts.map((p) => ({ "@id": `${abs(p.path)}#article` })),
    });
  }

  if (page.schema === "post") {
    graph.push({
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: page.headline,
      description: page.description,
      image: site.url + largest(page.image),
      datePublished: page.published,
      dateModified: page.updated,
      inLanguage: site.language,
      author: { "@id": ID.business },
      publisher: { "@id": ID.business },
      mainEntityOfPage: { "@id": `${url}#webpage` },
      isPartOf: { "@id": `${abs("/blog")}#blog` },
    });
    webpage.mainEntity = { "@id": `${url}#article` };
  }

  // FAQPage only for questions that are visible on this page
  const qa = page.faq ? faqItems(page.faq) : [];
  if (qa.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      isPartOf: { "@id": `${url}#webpage` },
      inLanguage: site.language,
      mainEntity: qa.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: stripTags(f.a) } })),
    });
  }

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 1);
  // "<" escaped so no text can close the script element
  return json.replace(/</g, "\\u003c");
}

/* ------------------------------------------------------------------ */
/* Head                                                                */
/* ------------------------------------------------------------------ */

function head(page) {
  const url = abs(page.path);
  const og = ogImageOf(page);
  const robots = page.noindex
    ? "noindex, follow"
    : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";
  const isPost = page.schema === "post";
  const lines = [
    `<meta charset="utf-8" />`,
    `<meta name="viewport" content="width=device-width, initial-scale=1" />`,
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${attr(page.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
  ];
  if (page.schema !== "error") lines.push(`<link rel="canonical" href="${url}" />`);
  lines.push(
    "",
    `<meta property="og:type" content="${isPost ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="${attr(site.name)}" />`,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:title" content="${attr(page.ogTitle || page.headline || stripTags(page.h1 || page.title))}" />`,
    `<meta property="og:description" content="${attr(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${site.url + og.url}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${attr(og.alt)}" />`,
  );
  if (isPost) {
    lines.push(
      `<meta property="article:published_time" content="${page.published}" />`,
      `<meta property="article:modified_time" content="${page.updated}" />`,
    );
  }
  lines.push(
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${attr(page.ogTitle || page.headline || stripTags(page.h1 || page.title))}" />`,
    `<meta name="twitter:description" content="${attr(page.description)}" />`,
    `<meta name="twitter:image" content="${site.url + og.url}" />`,
    "",
    `<link rel="icon" href="/favicon.ico" sizes="any" />`,
    `<link rel="icon" type="image/png" sizes="32x32" href="/assets/images/favicon/favicon-32x32.png" />`,
    `<link rel="apple-touch-icon" href="/assets/images/favicon/apple-touch-icon.png" />`,
    `<link rel="manifest" href="/assets/images/favicon/site.webmanifest" />`,
    `<meta name="theme-color" content="#0d141c" />`,
    "",
    `<link rel="preload" href="/assets/fonts/instrument-serif-latin.woff2" as="font" type="font/woff2" crossorigin />`,
    `<link rel="preload" href="/assets/fonts/instrument-sans-latin.woff2" as="font" type="font/woff2" crossorigin />`,
    `<link rel="stylesheet" href="${asset("modern-style.css")}" />`,
    `<link rel="stylesheet" href="${asset("assets/css/icons.css")}" />`,
    `<script>document.documentElement.classList.add("js");</script>`,
  );
  if (site.gtmId) {
    // Consent Mode v2 defaults, before any tag can load. GTM itself is only
    // injected by consent.js after the visitor agrees.
    lines.push(
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",wait_for_update:500});gtag("set","ads_data_redaction",true);</script>`,
    );
  }
  lines.push(
    `<script src="${asset("assets/js/snow.js")}" defer></script>`,
    `<script src="${asset("assets/js/modern-components.js")}" defer></script>`,
    `<script src="${asset("assets/js/consent.js")}"${site.gtmId ? ` data-gtm-id="${attr(site.gtmId)}"` : ""} defer></script>`,
    "",
    `<script type="application/ld+json">\n${graphFor(page)}\n</script>`,
  );
  return lines.join("\n");
}

/* ------------------------------------------------------------------ */
/* Body pieces                                                         */
/* ------------------------------------------------------------------ */

const partialVars = (page) => ({
  name: esc(site.name),
  legalName: esc(site.legalName),
  owner: esc(site.owner),
  phone: site.phone,
  phoneE164: site.phoneE164,
  email: site.email,
  whatsapp: site.whatsapp,
  mapsUrl: site.mapsUrl,
  street: site.address.street,
  postalCode: site.address.postalCode,
  city: site.address.city,
  countryName: site.address.countryName,
  hoursLabel: site.hours.label,
  year: String(new Date().getFullYear()),
  cookieLink: site.gtmId
    ? '<span class="sep">/</span><button type="button" class="link-button" data-cookie-settings>Cookie-Einstellungen</button>'
    : "",
  contactHref: page.path === "/" ? "#anfrage" : "/kontakt",
});

function header(page) {
  const nav = page.schema === "service" ? hubs[page.group].path : page.schema === "post" ? "/blog" : page.path;
  let html = fill(read("partials/header.html"), partialVars(page));
  html = html.replace(
    `<a href="${nav}" class="nav-link">`,
    `<a href="${nav}" class="nav-link active" aria-current="page">`,
  );
  return html.trim();
}

function footer(page) {
  let html = fill(read("partials/footer.html"), partialVars(page)).trim();
  // Mobile CTA bar everywhere except on the contact page, which is all CTA
  if (!page.hasForm && page.schema !== "error") html += "\n\n" + fill(read("partials/sticky-cta.html"), partialVars(page)).trim();
  return html;
}

function breadcrumbs(page) {
  const crumbs = breadcrumbOf(page);
  if (!crumbs.length) return "";
  const items = crumbs.map((c, i) =>
    i === crumbs.length - 1
      ? `<li aria-current="page">${esc(c.name)}</li>`
      : `<li><a href="${c.path}">${esc(c.name)}</a></li>`,
  );
  return `<nav class="breadcrumbs" aria-label="Brotkrümelnavigation">\n  <ol>\n    ${items.join("\n    ")}\n  </ol>\n</nav>`;
}

function hero(page, { actions = false } = {}) {
  const bg = page.heroImage ? img(page.heroImage, { sizes: "100vw", class: "page-hero__bg", priority: true, decorative: true }) : "";
  const lede = page.lede ? `\n    <p class="section-subtitle">${esc(page.lede)}</p>` : "";
  const cta = actions
    ? `\n    <div class="hero-cta on-ink">\n      <a href="/kontakt" class="btn btn-primary">Kostenloses Angebot <i class="fa fa-arrow-right" aria-hidden="true"></i></a>\n      <a href="tel:${site.phoneE164}" class="text-link">${site.phone}</a>\n    </div>`
    : "";
  return `<section class="hero-section page-hero" data-track-location="hero">
${indent(bg, 2)}
  <div class="section-container">
${indent(breadcrumbs(page), 4)}
    <div class="section-header">
      <p class="section-badge">${esc(page.eyebrow || "")}</p>
      <h1 class="section-title">${page.h1}</h1>${lede}${cta}
    </div>
  </div>
</section>`;
}

function faqList(key, prefix) {
  const set = faqs[key];
  if (!set) {
    fail(`unknown FAQ set "${key}"`);
    return "";
  }
  let n = 0;
  const item = (f) => {
    n += 1;
    const id = `${prefix}-${n}`;
    return `<div class="faq-item">
  <h3 class="faq-heading">
    <button class="faq-question" type="button" aria-expanded="false" aria-controls="${id}">
      ${esc(f.q)}
      <span class="faq-icon" aria-hidden="true"></span>
    </button>
  </h3>
  <div class="faq-answer" id="${id}">
    ${f.a.trim()}
  </div>
</div>`;
  };
  if (set[0]?.items) {
    return set
      .map((c) => `<div class="faq-category">\n  <h2 class="faq-category-title">${esc(c.category)}</h2>\n${indent(c.items.map(item).join("\n"), 2)}\n</div>`)
      .join("\n");
  }
  return set.map(item).join("\n");
}

function gallery(slugs, { labels = [], sizes } = {}) {
  return slugs
    .map((slug, i) => {
      const label = labels[i] ? `\n  <div class="gallery-overlay"><p class="gallery-label">${esc(labels[i])}</p></div>` : "";
      return `<a class="gallery-item" href="${largest(slug)}" data-lightbox>
${indent(img(slug, { sizes: sizes || "(min-width: 1100px) 400px, (min-width: 600px) 50vw, 100vw" }), 2)}${label}
</a>`;
    })
    .join("\n");
}

// Every photo of a group, in content/images.json order. Metal photos are the
// ones whose original lives in image-originals/metalltechnik/.
const imageEntries = JSON.parse(read("content/images.json")).images;
// first="a,b,c" puts those photos at the front (the ones a collapsed gallery
// shows), the rest follow in images.json order.
function groupImages(group, first = "") {
  const all = imageEntries
    .filter((i) => i.src.startsWith("metalltechnik/") === (group === "metalltechnik"))
    .map((i) => i.slug);
  const lead = first.split(",").map((x) => x.trim()).filter(Boolean);
  for (const slug of lead) if (!all.includes(slug)) fail(`gallery first=: "${slug}" is not in group ${group}`);
  return [...lead, ...all.filter((slug) => !lead.includes(slug))];
}

function serviceCards(group) {
  return servicePages
    .filter((s) => s.group === group)
    .map(
      (s) => `<article class="product-card">
  <a href="${s.path}" class="product-card__media" tabindex="-1" aria-hidden="true">
${indent(img(s.heroImage, { class: "product-image", sizes: "(min-width: 900px) 33vw, 100vw", decorative: true }), 4)}
  </a>
  <div class="product-content">
    <h3><a href="${s.path}">${esc(s.navLabel)}</a></h3>
    <p>${esc(s.teaser)}</p>
    <a href="${s.path}" class="product-link">Mehr zu ${esc(s.navLabel)} <i class="fa fa-arrow-right" aria-hidden="true"></i></a>
  </div>
</article>`,
    )
    .join("\n");
}

function blogList() {
  return posts
    .map(
      (p) => `<article class="product-card">
  <a href="${p.path}" class="product-card__media" tabindex="-1" aria-hidden="true">
${indent(img(p.image, { class: "product-image", sizes: "(min-width: 900px) 33vw, 100vw", decorative: true }), 4)}
  </a>
  <div class="product-content">
    <p class="post-meta"><time datetime="${p.published}">${dateDe(p.published)}</time></p>
    <h3><a href="${p.path}">${esc(p.headline)}</a></h3>
    <p>${esc(p.excerpt)}</p>
    <a href="${p.path}" class="product-link">Artikel lesen: ${esc(p.headline)} <i class="fa fa-arrow-right" aria-hidden="true"></i></a>
  </div>
</article>`,
    )
    .join("\n");
}

function postMeta(page) {
  const updated =
    page.updated && page.updated !== page.published
      ? `\n  <span><i class="fa fa-calendar" aria-hidden="true"></i> Aktualisiert am <time datetime="${page.updated}">${dateDe(page.updated)}</time></span>`
      : "";
  return `<div class="blog-meta">
  <span><i class="fa fa-calendar" aria-hidden="true"></i> Veröffentlicht am <time datetime="${page.published}">${dateDe(page.published)}</time></span>${updated}
  <span><i class="fa fa-clock" aria-hidden="true"></i> ${page.readingTime} Min. Lesezeit</span>
  <span><i class="fa fa-user" aria-hidden="true"></i> ${esc(site.name)}</span>
</div>`;
}

function relatedLinks(paths) {
  return paths
    .map((p) => {
      const target = byPath[p];
      if (!target) {
        fail(`related link to unknown page ${p}`);
        return "";
      }
      const label = target.schema === "post" ? `Ratgeber: ${target.headline}` : stripTags(target.h1);
      return `<li><a href="${p}">${esc(label)} <i class="fa fa-arrow-right" aria-hidden="true"></i></a></li>`;
    })
    .join("\n");
}

function postRelated(page) {
  const links = [...(page.services || []).map((s) => `/${s}`), ...(page.hubs || [])];
  return `<aside class="related-box" data-track-location="post_related">
  <h2>Passende Leistungen von G &amp; B Reklamebau</h2>
  <ul class="related-links">
${indent(relatedLinks(links), 4)}
  </ul>
</aside>`;
}

function price(page) {
  if (!site.showPrices || !page.price?.from) return "";
  return `<p class="price-hint"><strong>ab € ${esc(page.price.from)}</strong> ${esc(page.price.unit || "")}<span>${esc(page.price.note || "")}</span></p>`;
}

const DEFAULT_PROCESS = [
  { h3: "Beratung", p: "Wir helfen bei der Auswahl der passenden Lösung und bringen eigene Ideen ein, wie Ihre Werbung bei Kunden wirkt." },
  { h3: "Planung & Design", p: "Sorgfältige Planung und Visualisierung, damit Sie vor der Produktion genau sehen, was Sie bekommen." },
  { h3: "Umsetzung", p: "Produktion in Graz und Montage vor Ort, mit Präzision und Verantwortung in jedem Arbeitsschritt." },
  { h3: "Wartung", p: "Auch nach der Montage sind wir für Kontrolle, Wartung und Nachbetreuung Ihrer Anlage da." },
];

/* ------------------------------------------------------------------ */
/* Service page template                                               */
/* ------------------------------------------------------------------ */

function renderService(s) {
  const steps = (s.process || DEFAULT_PROCESS)
    .map(
      (st, i) => `<li class="process-step">
  <span class="step-num">${String(i + 1).padStart(2, "0")}</span>
  <h3>${esc(st.h3)}</h3>
  <p>${esc(st.p)}</p>
</li>`,
    )
    .join("\n");
  const offer = s.offer.items
    .map(
      (it, i) => `<li class="text-item">
  <span class="num">${String(i + 1).padStart(2, "0")}</span>
  <h3>${esc(it.h3)}</h3>
  <p>${esc(it.p)}</p>
</li>`,
    )
    .join("\n");
  const relatedPaths = [...s.related.services.map((x) => `/${x}`), hubs[s.group].path, ...s.related.posts];
  const [firstP, ...moreP] = s.intro.paragraphs;
  const introImage = s.gallery.images.find((x) => x !== s.heroImage) || s.heroImage;

  return `<!doctype html>
<!-- Generated by scripts/build.mjs from content/services.mjs. Do not edit this file. -->
<html lang="de">
  <head>
${indent(head(s), 4)}
  </head>

  <body>
${indent(header(s), 4)}

    <main id="main">
${indent(hero(s, { actions: true }), 6)}

      <section class="services-section service-intro" data-track-location="service_intro">
        <div class="section-container service-intro__grid">
          <div>
            <h2 class="section-title">${esc(s.intro.h2)}</h2>
            <p class="section-lead">${esc(firstP)}</p>
${moreP.map((p) => `            <p>${esc(p)}</p>`).join("\n")}
${price(s) ? indent(price(s), 12) : ""}
          </div>
          <figure class="service-intro__figure">
${indent(img(introImage, { sizes: "(min-width: 900px) 40vw, 100vw" }), 12)}
          </figure>
        </div>
      </section>

      <section class="services-section">
        <div class="section-container">
          <div class="section-header">
            <h2 class="section-title">${esc(s.offer.h2)}</h2>
          </div>
          <ul class="text-grid">
${indent(offer, 12)}
          </ul>
        </div>
      </section>

      <section class="gallery-section">
        <div class="section-container">
          <div class="section-header">
            <h2 class="section-title">${esc(s.gallery.h2)}</h2>
          </div>
          <div class="gallery-grid">
${indent(gallery(s.gallery.images), 12)}
          </div>
        </div>
      </section>

      <section class="services-section" id="ablauf">
        <div class="section-container">
          <div class="section-header">
            <h2 class="section-title">So läuft Ihr Projekt ab</h2>
          </div>
          <ol class="process-grid">
${indent(steps, 12)}
          </ol>
        </div>
      </section>

      <section class="faq-section" data-track-location="faq">
        <div class="section-container faq-layout">
          <aside class="faq-aside">
            <h2>Häufige Fragen zu ${esc(s.navLabel)}</h2>
            <p>Ihre Frage ist nicht dabei? G &amp; B Reklamebau berät Sie kostenlos, am Telefon oder vor Ort.</p>
            <a href="/kontakt" class="btn btn-primary">Frage stellen <i class="fa fa-arrow-right" aria-hidden="true"></i></a>
          </aside>
          <div class="faq-list">
${indent(faqList(s.faq, `faq-${s.slug}`), 12)}
          </div>
        </div>
      </section>

      <section class="related-section">
        <div class="section-container">
          <h2 class="section-title">Passende Leistungen und Ratgeber</h2>
          <ul class="related-links">
${indent(relatedLinks(relatedPaths), 12)}
          </ul>
        </div>
      </section>

${indent(fill(read("partials/cta.html"), partialVars(s)).trim(), 6)}
    </main>

${indent(footer(s), 4)}
  </body>
</html>
`;
}

/* ------------------------------------------------------------------ */
/* Directives in hand-written pages                                    */
/* ------------------------------------------------------------------ */

const DIRECTIVE = /([ \t]*)<!-- @(?!end\b)([a-z0-9-]+)((?:\s+[a-z0-9-]+(?:="[^"]*")?)*)\s*-->[\s\S]*?<!-- @end -->/g;

function parseArgs(str) {
  const args = {};
  const flags = [];
  for (const m of str.matchAll(/([a-z0-9-]+)(?:="([^"]*)")?/g)) {
    if (m[2] === undefined) flags.push(m[1]);
    else args[m[1]] = m[2];
  }
  return { args, flags };
}

function renderDirective(name, args, flags, page) {
  switch (name) {
    case "head":
      return head(page);
    case "header":
      return header(page);
    case "footer":
      return footer(page);
    case "cta":
      return fill(read("partials/cta.html"), partialVars(page)).trim();
    case "form":
      return read("partials/contact-form.html").trim();
    case "hero":
      return hero(page, { actions: flags.includes("actions") });
    case "field": {
      const key = flags[0];
      if (page[key] === undefined) fail(`${page.file}: @field ${key} is not set in content/pages.mjs`);
      return key === "h1" ? page[key] : esc(page[key] ?? "");
    }
    case "img":
      return img(flags[0], { sizes: args.sizes, class: args.class, alt: args.alt, priority: flags.includes("priority"), decorative: flags.includes("decorative") });
    case "gallery":
      return gallery(args.images ? args.images.split(",").map((x) => x.trim()) : groupImages(args.group, args.first), {
        labels: args.labels ? args.labels.split(",").map((x) => x.trim()) : [],
        sizes: args.sizes,
      });
    case "faq":
      return faqList(args.set || page.faq, `faq-${args.set || page.faq}`);
    case "services":
      return serviceCards(args.group);
    case "blog-list":
      return blogList();
    case "post-meta":
      return postMeta(page);
    case "post-related":
      return postRelated(page);
    default:
      fail(`${page.file}: unknown directive @${name}`);
      return "";
  }
}

function renderHandPage(page) {
  if (!exists(page.file)) {
    fail(`${page.file} listed in content/pages.mjs but missing`);
    return null;
  }
  const src = read(page.file);
  // Every opening marker must be matched; otherwise the next <!-- @end -->
  // would be paired with the wrong one and swallow text.
  const openers = (src.match(/<!-- @(?!end\b)[a-z0-9-]+/g) || []).length;
  const closers = (src.match(/<!-- @end -->/g) || []).length;
  const matched = [...src.matchAll(DIRECTIVE)].length;
  if (openers !== closers || openers !== matched) {
    fail(`${page.file}: ${openers} markers, ${closers} @end, ${matched} well-formed. Fix the markers; file left unchanged.`);
    return null;
  }
  return src.replace(DIRECTIVE, (m, ws, name, argStr) => {
    const { args, flags } = parseArgs(argStr || "");
    const open = `<!-- @${name}${argStr || ""} -->`;
    const body = renderDirective(name, args, flags, page);
    return `${ws}${open}\n${indent(body, ws.length)}\n${ws}<!-- @end -->`;
  });
}

/* ------------------------------------------------------------------ */
/* Checks on the finished HTML                                         */
/* ------------------------------------------------------------------ */

const knownPaths = new Set(allPages.filter((p) => p.schema !== "error").map((p) => p.path));

function checkPage(page, html) {
  const where = page.file;
  const titleKw = page.title.split(" | ")[0];
  if (page.title.length > 60) warn(`${where}: title ${page.title.length} chars (max 60)`);
  if (titleKw.length > 47) warn(`${where}: title keyword part ${titleKw.length} chars (max 47)`);
  if (!page.noindex && (page.description.length < 120 || page.description.length > 160))
    warn(`${where}: description ${page.description.length} chars (120–160)`);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(`${where}: ${h1s} <h1> elements (exactly 1 required)`);
  if (/<main[\s>]/.test(html) === false) fail(`${where}: no <main> landmark`);

  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (!url.startsWith("/") || url.startsWith("//")) continue;
    const clean = url.split("#")[0].split("?")[0];
    if (!clean) continue;
    if (/\.html$/.test(clean)) fail(`${where}: link to ${url} (use the clean URL without .html)`);
    else if (knownPaths.has(clean)) continue;
    else if (!exists(clean.slice(1))) fail(`${where}: broken link or file ${url}`);
  }
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(",")) {
      const u = part.trim().split(" ")[0];
      if (u.startsWith("/") && !exists(u.slice(1))) fail(`${where}: missing image ${u}`);
    }
  }
}

/* ------------------------------------------------------------------ */
/* Sitemap, robots.txt, llms.txt                                       */
/* ------------------------------------------------------------------ */

function sitemap() {
  const urls = allPages
    .filter((p) => !p.noindex)
    .map((p) => `  <url>\n    <loc>${abs(p.path)}</loc>\n    <lastmod>${p.updated}</lastmod>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<!-- Generated by scripts/build.mjs from content/pages.mjs and content/services.mjs. Do not edit. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
}

function robots() {
  const training = site.allowAiTraining === false ? "Disallow: /" : "Allow: /";
  return `# robots.txt for ${site.url}
# Generated by scripts/build.mjs. Do not edit; see content/site.mjs.

User-agent: *
Allow: /
Disallow: /api/

# Search engines and AI answer engines (cited with a link in answers)
User-agent: Googlebot
User-agent: Bingbot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Claude-SearchBot
User-agent: Claude-User
Allow: /
Disallow: /api/

# AI training crawlers. Blocking them has no effect on Google Search.
# To opt out, set allowAiTraining: false in content/site.mjs.
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
${training}
Disallow: /api/

Sitemap: ${site.url}/sitemap.xml
`;
}

function llms() {
  const line = (p) => `- [${stripTags(p.h1 || p.headline || p.title)}](${abs(p.path)}): ${p.description}`;
  const svc = servicePages.map(line);
  return `# ${site.name}

> ${byPath["/"].lede}

- Adresse: ${site.address.street}, ${site.address.postalCode} ${site.address.city}, ${site.address.countryName}
- Telefon: ${site.phone}, E-Mail: ${site.email}
- Öffnungszeiten: ${site.hours.label}
- Einsatzgebiet: Montage in Graz und der Steiermark, Lieferung in ganz Österreich
- Inhaber: ${site.owner} (${site.ownerRole.replace(/^Inhaber,\s*/, "")})

## Leistungen

${line(byPath["/werbetechnik"])}
${svc.join("\n")}
${line(byPath["/metalltechnik"])}
${line(byPath["/dienstleistungen"])}

## Information

${line(byPath["/faq"])}
${line(byPath["/kontakt"])}
${posts.map(line).join("\n")}
`;
}

/* ------------------------------------------------------------------ */
/* Run                                                                 */
/* ------------------------------------------------------------------ */

for (const page of handPages) {
  const html = renderHandPage(page);
  if (html === null) continue;
  checkPage(page, html);
  write(page.file, html);
}
for (const s of servicePages) {
  const html = renderService(s);
  checkPage(s, html);
  write(s.file, html);
}
write("sitemap.xml", sitemap());
write("robots.txt", robots());
write("llms.txt", llms());

for (const w of warnings) console.warn("warning:", w);
for (const p of problems) console.error("error:", p);

if (CHECK) {
  if (changed.length) console.error(`out of date (run node scripts/build.mjs): ${changed.join(", ")}`);
  process.exit(problems.length || changed.length ? 1 : 0);
}
console.log(changed.length ? `updated: ${changed.join(", ")}` : "everything up to date");
process.exit(problems.length ? 1 : 0);
