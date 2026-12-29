// English page entries (/en/…). Same fields and limits as content/pages.mjs.
// de: the path of the German counterpart. It produces the hreflang links,
// the DE/EN switch in the header and the sitemap alternates.
//
// British English. Keep facts identical to the German pages; translate, do
// not add claims. Legal pages are translations; the German text is binding.

export const pages = [
  {
    file: "en/index.html",
    path: "/en",
    de: "/",
    schema: "home",
    updated: "2026-12-28",
    title: "Illuminated Signs & Metalwork in Graz | G & B Reklamebau",
    description:
      "Illuminated signs, LED letters, light boxes, business signs and metalwork from Graz, Austria: planned, made and installed by one team. Free consultation.",
    eyebrow: "Signage and metalwork for Graz, Styria and all of Austria",
    h1: 'Illuminated signs &amp; metalwork<br /><em>from Graz.</em>',
    ogTitle: "Illuminated Signs & Metalwork from Graz | G & B Reklamebau",
    lede:
      "G & B Reklamebau makes illuminated signs, LED channel letters, light boxes, business signs and metal structures in Graz and installs them throughout Styria. From the first sketch to installation on your facade, planned by qualified sign maker and metalwork technician Göksal Balikci.",
    heroImage: "leuchtbuchstaben-pizzeria-mirano-nacht",
    faq: "home",
  },
  {
    file: "en/signage.html",
    path: "/en/signage",
    de: "/werbetechnik",
    schema: "hub",
    group: "werbetechnik",
    updated: "2026-12-28",
    navLabel: "Signage",
    title: "Sign Maker in Graz: Illuminated Signs & Signage | G & B",
    description:
      "Signage from Graz, Austria: illuminated letters, light boxes, business signs, sign boards and window graphics. Made and installed by one team.",
    eyebrow: "Signage",
    h1: "Signage from Graz: illuminated signs, business signs and lettering",
    lede:
      "G & B Reklamebau plans, makes and installs signage for businesses in Graz, Styria and all of Austria: illuminated letters, light boxes, business signs, sign boards and window graphics.",
    heroImage: "leuchtreklame-pizzeria-mirano-fassade-nacht",
    ogImage: "leuchtreklame-pizzeria-mirano-fassade-nacht",
  },
  {
    file: "en/metalwork.html",
    path: "/en/metalwork",
    de: "/metalltechnik",
    schema: "hub",
    group: "metalltechnik",
    updated: "2026-12-28",
    navLabel: "Metalwork",
    title: "Metalwork & Metal Fabrication in Graz | G & B Reklamebau",
    description:
      "Metalwork in Graz, Austria: railings, stairs, gates, carports, canopies and custom structures in steel, stainless steel and aluminium, made to measure.",
    eyebrow: "Metalwork",
    h1: "Metalwork from Graz: railings, stairs and structures made to measure",
    lede:
      "G & B Metalltechnik makes railings, stairs, gates, carports, canopies and custom structures in steel, stainless steel and aluminium in Graz, for private customers and businesses throughout Styria.",
    heroImage: "weinregal-stahl-gastronomie",
    ogImage: "weinregal-stahl-gastronomie",
    faq: "metalltechnik",
    serviceType: "Metalwork and metal fabrication",
  },
  {
    file: "en/trade-services.html",
    path: "/en/trade-services",
    de: "/dienstleistungen",
    schema: "hub",
    group: "dienstleistungen",
    updated: "2026-12-28",
    navLabel: "Trade Services",
    title: "Subcontracting & Contract Manufacturing Graz | G & B",
    description:
      "Services for trades, metal fabricators and industry in Graz: contract manufacturing to your specifications, project support and subcontracting.",
    eyebrow: "Services for trades, commerce and industry",
    h1: "Services for businesses: subcontracting and contract manufacturing from Graz",
    lede:
      "G & B Reklamebau supports trade, metal fabrication and industrial businesses in Graz and Styria as a subcontractor and with contract manufacturing to your specifications. Billing is by the hour or as agreed.",
    heroImage: "werbetafel-unterkonstruktion-metall",
    ogImage: "montage-stahlkonstruktion-dach",
    faq: "dienstleistungen",
    serviceType: "Subcontracting and contract manufacturing in metalwork and signage",
    audience: "Trade businesses, locksmiths and metal fabricators, steel construction, plant engineering, mechanical engineering, industrial and manufacturing companies",
  },
  {
    file: "en/contact.html",
    path: "/en/contact",
    de: "/kontakt",
    schema: "contact",
    updated: "2026-12-28",
    navLabel: "Contact",
    title: "Contact & Free Quote: Sign Maker Graz | G & B Reklamebau",
    description:
      "G & B Reklamebau, Puchstraße 145, Tor 5, 8055 Graz, Austria. Call +43 664 22 42 907, message us on WhatsApp or email. Advice and quotes are free.",
    eyebrow: "Contact",
    h1: "Contact us for a free quote",
    lede:
      "Call G & B Reklamebau, send a WhatsApp message or use the form. Advice and quotes for illuminated signs, business signs and metalwork are free and without obligation.",
    heroImage: "montage-einzelbuchstaben-werkstatt",
    hasForm: true,
  },
  {
    file: "en/faq.html",
    path: "/en/faq",
    de: "/faq",
    schema: "faq",
    updated: "2026-12-28",
    navLabel: "FAQ",
    title: "Illuminated Signs & Metalwork: FAQ | G & B Reklamebau",
    description:
      "Answers on prices, delivery times, installation and maintenance of illuminated signs, LED letters, light boxes and metalwork from G & B Reklamebau in Graz.",
    eyebrow: "Frequently asked questions",
    h1: "Frequently asked questions about illuminated signs and metalwork",
    lede:
      "Answers from G & B Reklamebau in Graz on costs, delivery times, installation, maintenance and metalwork.",
    heroImage: "einzelbuchstaben-velo-food-market",
    faq: "faqPage",
  },
  {
    file: "en/blog.html",
    path: "/en/blog",
    de: "/blog",
    schema: "blog",
    updated: "2026-12-28",
    navLabel: "Blog",
    title: "Guides: Illuminated Signs & Metalwork | G & B Reklamebau",
    description:
      "Tips, comparisons, trends and case studies on illuminated signs, LED signage and metalwork, from the workshop of G & B Reklamebau in Graz, Austria.",
    eyebrow: "Know-how & trends",
    h1: "Guides: illuminated signs, business signs and metalwork",
    lede:
      "Expert knowledge, tips and current trends in illuminated signage and metalwork from the workshop of G & B Reklamebau in Graz.",
    heroImage: "leuchtbuchstaben-putzengel-nacht",
  },

  // ---- Blog posts --------------------------------------------------------
  {
    file: "en/blog/illuminated-sign-tips.html",
    path: "/en/blog/illuminated-sign-tips",
    de: "/blog/tipps-lichtwerbung",
    schema: "post",
    published: "2026-02-09",
    updated: "2026-12-28",
    readingTime: 5,
    headline: "Tips for effective illuminated signage",
    title: "Tips for Effective Illuminated Signs | G & B Reklamebau",
    description:
      "Tips for effective illuminated signage: location, size and legibility, LED technology, design and maintenance. From the practice of G & B Reklamebau in Graz.",
    excerpt:
      "How the right illuminated sign wins customers and shows your brand in its best light. From planning to installation.",
    image: "leuchtkasten-go-west-herrenfriseur",
    services: ["illuminated-letters", "light-boxes"],
  },
  {
    file: "en/blog/led-vs-neon-signs.html",
    path: "/en/blog/led-vs-neon-signs",
    de: "/blog/led-vs-traditionell",
    schema: "post",
    published: "2026-02-09",
    updated: "2026-12-28",
    readingTime: 6,
    headline: "LED vs. traditional illuminated signs",
    title: "LED vs. Neon Signs Compared | G & B Reklamebau",
    description:
      "LED or neon? We compare modern LED technology with traditional illuminated signs: costs, lifespan, energy consumption and efficiency in detail.",
    excerpt:
      "A detailed comparison of modern LED technology and classic illuminated signs. Which solution suits your business?",
    image: "leuchtbuchstaben-beyti-restaurant",
    services: ["illuminated-letters", "light-boxes"],
  },
  {
    file: "en/blog/metalwork-trends-2026.html",
    path: "/en/blog/metalwork-trends-2026",
    de: "/blog/metalltechnik-trends",
    schema: "post",
    published: "2026-02-09",
    updated: "2026-12-28",
    readingTime: 7,
    headline: "Metalwork trends 2026",
    title: "Metalwork Trends 2026 | G & B Reklamebau",
    description:
      "Metalwork trends 2026: sustainable materials, digital fabrication, laser technology and modern surface finishes, explained by a metalwork technician in Graz.",
    excerpt:
      "Sustainable materials, digital fabrication and modern surface finishes: the trends shaping metalwork in 2026.",
    image: "stiegengelaender-glas-edelstahl",
    services: ["railings"],
    hubs: ["/en/metalwork"],
  },
  {
    file: "en/blog/project-case-studies.html",
    path: "/en/blog/project-case-studies",
    de: "/blog/projekt-fallstudien",
    schema: "post",
    published: "2026-02-09",
    updated: "2026-12-28",
    readingTime: 8,
    headline: "Successful projects: case studies",
    title: "Case Studies: Signs & Metalwork in Graz | G & B",
    description:
      "Four projects from Graz in detail: LED illuminated signs, metalwork and tailor-made advertising solutions. The brief, the work and the result.",
    excerpt:
      "Four selected projects from Graz: how we solve individual challenges, from illuminated signs to metalwork.",
    image: "leuchtbuchstaben-beyti-restaurant",
    services: ["illuminated-letters", "light-boxes"],
    hubs: ["/en/metalwork"],
  },

  // ---- Legal pages (noindex, not in the sitemap) -------------------------
  {
    file: "en/imprint.html",
    path: "/en/imprint",
    de: "/impressum",
    schema: "legal",
    noindex: true,
    updated: "2026-12-28",
    title: "Imprint | G & B Reklamebau Graz",
    description:
      "Imprint of G & B Reklamebau under §5 of the Austrian E-Commerce Act: Göksal Balikci, Puchstraße 145, Tor 5, 8055 Graz, Austria.",
    eyebrow: "Legal",
    h1: "Imprint",
    heroImage: "montage-stahlkonstruktion-dach",
  },
  {
    file: "en/privacy.html",
    path: "/en/privacy",
    de: "/datenschutz",
    schema: "legal",
    noindex: true,
    updated: "2026-12-28",
    title: "Privacy Policy | G & B Reklamebau Graz",
    description:
      "Privacy policy of G & B Reklamebau under the GDPR: which data we process, for what purpose, for how long, and what rights you have.",
    eyebrow: "Legal",
    h1: "Privacy policy",
    heroImage: "montage-stahlkonstruktion-dach",
  },
  {
    file: "en/terms.html",
    path: "/en/terms",
    de: "/agb",
    schema: "legal",
    noindex: true,
    updated: "2026-12-28",
    title: "Terms and Conditions | G & B Reklamebau Graz",
    description:
      "General terms and conditions of G & B Reklamebau for the metalwork trade under Austrian law (ABGB, UGB, KSchG). English translation for convenience.",
    eyebrow: "Legal",
    h1: "General terms and conditions",
    heroImage: "montage-stahlkonstruktion-dach",
  },
];
