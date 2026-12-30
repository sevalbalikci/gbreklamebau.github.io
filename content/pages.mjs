// SEO texts for the hand-written pages. Service pages live in services.mjs.
//
// The build (scripts/build.mjs) writes the whole <head> (title, description,
// canonical, Open Graph, Twitter, robots, JSON-LD) from these fields, plus
// the subpage hero, breadcrumbs, sitemap.xml and llms.txt.
//
// Length limits (the build warns when one is broken):
//   title        ≤ 60 characters. Keyword first, place second, brand last.
//                Keep the part before " | " ≤ 47 so Google cuts the brand,
//                not the keyword.
//   description  120–160 characters. Mirrors the lede + a reason to click.
//   h1           exactly one per page, with the primary keyword.
//   lede         1–3 sentences naming business, service and area.
//
// updated: date of the last real CONTENT change (not design or code). It is
// the sitemap <lastmod>. Bump it only when the text or photos change.
//
// schema: home | hub | contact | faq | blog | post | legal | error

export const pages = [
  {
    file: "index.html",
    path: "/",
    schema: "home",
    updated: "2026-12-23",
    title: "Leuchtreklame & Metalltechnik in Graz | G & B Reklamebau",
    description:
      "Leuchtreklame, LED-Buchstaben, Leuchtkästen, Schilder und Metallbau aus Graz: geplant, gefertigt und montiert aus einer Hand. Kostenlose Beratung.",
    eyebrow: "Werbe- und Metalltechnik für Graz, die Steiermark und ganz Österreich",
    h1: 'Leuchtreklame &amp; Metallbau<br /><em>aus Graz.</em>',
    ogTitle: "Leuchtreklame & Metallbau aus Graz | G & B Reklamebau",
    lede:
      "G & B Reklamebau fertigt in Graz Leuchtreklame, LED-Einzelbuchstaben, Leuchtkästen, Schilder und Metallkonstruktionen und montiert sie in der ganzen Steiermark. Von der ersten Skizze bis zur Montage an Ihrer Fassade, geplant vom geprüften Werbe- und Metalltechniker Göksal Balikci.",
    heroImage: "leuchtbuchstaben-pizzeria-mirano-nacht",
    faq: "home",
  },
  {
    file: "werbetechnik.html",
    path: "/werbetechnik",
    schema: "hub",
    group: "werbetechnik",
    updated: "2026-12-23",
    navLabel: "Werbetechnik",
    title: "Werbetechnik Graz: Leuchtreklame & Schilder | G & B",
    description:
      "Werbetechnik aus Graz: Leuchtbuchstaben, Leuchtkästen, Firmenschilder, Werbetafeln und Fensterbeschriftung. Fertigung und Montage aus einer Hand.",
    eyebrow: "Werbetechnik",
    h1: "Werbetechnik aus Graz: Leuchtreklame, Schilder und Beschriftung",
    lede:
      "G & B Reklamebau plant, fertigt und montiert Werbeanlagen für Unternehmen in Graz, der Steiermark und ganz Österreich: Leuchtbuchstaben, Leuchtkästen, Firmenschilder, Werbetafeln und Fensterbeschriftung.",
    heroImage: "leuchtreklame-pizzeria-mirano-fassade-nacht",
    ogImage: "leuchtreklame-pizzeria-mirano-fassade-nacht",
  },
  {
    file: "metalltechnik.html",
    path: "/metalltechnik",
    schema: "hub",
    group: "metalltechnik",
    updated: "2026-12-23",
    navLabel: "Metalltechnik",
    title: "Schlosserei & Metalltechnik in Graz | G & B Reklamebau",
    description:
      "Metalltechnik und Schlosserarbeiten in Graz: Geländer, Stiegen, Tore, Carports, Überdachungen und Sonderkonstruktionen aus Stahl, Edelstahl und Aluminium.",
    eyebrow: "Metalltechnik",
    h1: "Metalltechnik aus Graz: Geländer, Stiegen und Konstruktionen nach Maß",
    lede:
      "G & B Metalltechnik fertigt in Graz Geländer, Stiegen, Tore, Carports, Überdachungen und Sonderkonstruktionen aus Stahl, Edelstahl und Aluminium, für Privatkunden und Betriebe in der ganzen Steiermark.",
    heroImage: "weinregal-stahl-gastronomie",
    ogImage: "weinregal-stahl-gastronomie",
    faq: "metalltechnik",
    serviceType: "Metalltechnik und Schlosserarbeiten",
  },
  {
    file: "dienstleistungen.html",
    path: "/dienstleistungen",
    schema: "hub",
    group: "dienstleistungen",
    updated: "2026-12-28",
    navLabel: "Dienstleistungen",
    title: "Subunternehmer & Auftragsfertigung Metall Graz | G & B",
    description:
      "Dienstleistungen für Handwerk, Metallbau und Industrie in Graz: Auftragsfertigung nach Vorgaben, Projektunterstützung und Einsätze als Subunternehmer.",
    eyebrow: "Dienstleistungen für Handwerk, Gewerbe und Industrie",
    h1: "Dienstleistungen für Betriebe: Subunternehmer und Auftragsfertigung aus Graz",
    lede:
      "G & B Reklamebau unterstützt Handwerks-, Metallbau- und Industriebetriebe in Graz und der Steiermark als Subunternehmer und mit Auftragsfertigung nach Ihren Vorgaben. Abgerechnet wird auf Stundenbasis oder nach Vereinbarung.",
    heroImage: "werbetafel-unterkonstruktion-metall",
    ogImage: "montage-stahlkonstruktion-dach",
    faq: "dienstleistungen",
    serviceType: "Subunternehmerleistungen und Auftragsfertigung in der Metall- und Werbetechnik",
    audience: "Handwerks-, Schlosserei-, Metallbau-, Stahlbau-, Anlagenbau-, Maschinenbau-, Industrie- und Produktionsbetriebe",
  },
  {
    file: "kontakt.html",
    path: "/kontakt",
    schema: "contact",
    updated: "2026-12-23",
    navLabel: "Kontakt",
    title: "Kontakt & Angebot: Leuchtreklame Graz | G & B Reklamebau",
    description:
      "G & B Reklamebau, Puchstraße 145, Tor 5, 8055 Graz. Anrufen unter +43 664 22 42 907, per WhatsApp oder E-Mail. Beratung und Angebot kostenlos.",
    eyebrow: "Kontakt",
    h1: "Kontakt und kostenloses Angebot",
    lede:
      "Rufen Sie G & B Reklamebau an, schreiben Sie per WhatsApp oder nutzen Sie das Formular. Beratung und Angebot für Leuchtreklame, Schilder und Metalltechnik sind kostenlos und unverbindlich.",
    heroImage: "montage-einzelbuchstaben-werkstatt",
    hasForm: true,
  },
  {
    file: "faq.html",
    path: "/faq",
    schema: "faq",
    updated: "2026-12-23",
    navLabel: "FAQ",
    title: "Leuchtreklame & Metalltechnik: Häufige Fragen | G & B",
    description:
      "Antworten zu Preisen, Lieferzeiten, Montage und Wartung von Leuchtreklame, LED-Buchstaben, Leuchtkästen und Metalltechnik von G & B Reklamebau in Graz.",
    eyebrow: "Häufige Fragen",
    h1: "Häufige Fragen zu Leuchtreklame und Metalltechnik",
    lede:
      "Antworten von G & B Reklamebau aus Graz zu Kosten, Lieferzeit, Montage, Wartung und Metallbau.",
    heroImage: "einzelbuchstaben-velo-food-market",
    faq: "faqPage",
  },
  {
    file: "blog.html",
    path: "/blog",
    schema: "blog",
    updated: "2026-12-23",
    navLabel: "Blog",
    title: "Ratgeber Leuchtreklame & Metalltechnik | G & B Reklamebau",
    description:
      "Tipps, Vergleiche, Trends und Fallstudien zu Leuchtreklame, LED-Lichtwerbung und Metalltechnik, aus der Werkstatt von G & B Reklamebau in Graz.",
    eyebrow: "Wissen & Trends",
    h1: "Ratgeber: Leuchtreklame, Schilder und Metalltechnik",
    lede:
      "Expertenwissen, Tipps und aktuelle Trends rund um Leuchtreklame und Metalltechnik aus der Werkstatt von G & B Reklamebau in Graz.",
    heroImage: "leuchtbuchstaben-putzengel-nacht",
  },

  // ---- Blog posts --------------------------------------------------------
  // published / updated: real dates, shown on the page and in the markup.
  // service: the matching service page, linked at the end of the post.
  {
    file: "blog/tipps-lichtwerbung.html",
    path: "/blog/tipps-lichtwerbung",
    schema: "post",
    published: "2026-02-09",
    updated: "2026-12-23",
    readingTime: 5,
    headline: "Tipps für effektive Lichtwerbung",
    title: "Tipps für effektive Lichtwerbung | G & B Reklamebau",
    description:
      "Tipps für effektive Lichtwerbung: Standortwahl, Größe und Lesbarkeit, LED-Technologie, Design und Wartung. Aus der Praxis von G & B Reklamebau in Graz.",
    excerpt:
      "Wie Sie mit der richtigen Lichtwerbung Kunden gewinnen und Ihre Marke ins beste Licht rücken. Von der Planung bis zur Umsetzung.",
    image: "leuchtkasten-go-west-herrenfriseur",
    services: ["leuchtbuchstaben", "leuchtkasten"],
  },
  {
    file: "blog/led-vs-traditionell.html",
    path: "/blog/led-vs-traditionell",
    schema: "post",
    published: "2026-02-09",
    updated: "2026-12-23",
    readingTime: 6,
    headline: "LED vs. traditionelle Leuchtreklame",
    title: "LED vs. Neon: Leuchtreklame im Vergleich | G & B Reklamebau",
    description:
      "LED oder Neon? Wir vergleichen moderne LED-Technologie mit traditionellen Leuchtreklamen: Kosten, Lebensdauer, Energieverbrauch und Effizienz im Detail.",
    excerpt:
      "Ein detaillierter Vergleich zwischen moderner LED-Technologie und klassischen Leuchtreklamen. Welche Lösung passt zu Ihrem Unternehmen?",
    image: "leuchtbuchstaben-beyti-restaurant",
    services: ["leuchtbuchstaben", "leuchtkasten"],
  },
  {
    file: "blog/metalltechnik-trends.html",
    path: "/blog/metalltechnik-trends",
    schema: "post",
    published: "2026-02-09",
    updated: "2026-12-23",
    readingTime: 7,
    headline: "Metalltechnik-Trends 2026",
    title: "Metalltechnik-Trends 2026 | G & B Reklamebau",
    description:
      "Metalltechnik-Trends 2026: nachhaltige Materialien, digitale Fertigung, Lasertechnologie und moderne Oberflächen, vom Metalltechniker in Graz erklärt.",
    excerpt:
      "Nachhaltige Materialien, digitale Fertigung und moderne Oberflächen: die Trends, die den Metallbau 2026 prägen.",
    image: "stiegengelaender-glas-edelstahl",
    services: ["gelaender"],
    hubs: ["/metalltechnik"],
  },
  {
    file: "blog/projekt-fallstudien.html",
    path: "/blog/projekt-fallstudien",
    schema: "post",
    published: "2026-02-09",
    updated: "2026-12-23",
    readingTime: 8,
    headline: "Erfolgreiche Projekte: Fallstudien",
    title: "Fallstudien: Leuchtreklame & Metallbau in Graz | G & B Blog",
    description:
      "Vier Projekte aus Graz im Detail: LED-Leuchtreklamen, Metalltechnik und maßgeschneiderte Werbelösungen. Aufgabe, Umsetzung und Ergebnis.",
    excerpt:
      "Vier ausgewählte Projekte aus Graz: wie wir individuelle Herausforderungen lösen, von der Leuchtreklame bis zum Metallbau.",
    image: "leuchtbuchstaben-beyti-restaurant",
    services: ["leuchtbuchstaben", "leuchtkasten"],
    hubs: ["/metalltechnik"],
  },

  // ---- Legal and system pages (noindex, not in the sitemap) --------------
  {
    file: "impressum.html",
    path: "/impressum",
    schema: "legal",
    noindex: true,
    updated: "2026-11-16",
    title: "Impressum | G & B Reklamebau Graz",
    description:
      "Impressum von G & B Reklamebau gemäß §5 E-Commerce-Gesetz: Göksal Balikci, Puchstraße 145, Tor 5, 8055 Graz, Österreich.",
    eyebrow: "Rechtliches",
    h1: "Impressum",
    heroImage: "montage-stahlkonstruktion-dach",
  },
  {
    file: "datenschutz.html",
    path: "/datenschutz",
    schema: "legal",
    noindex: true,
    updated: "2026-12-29",
    title: "Datenschutzerklärung | G & B Reklamebau Graz",
    description:
      "Datenschutzerklärung von G & B Reklamebau gemäß DSGVO: welche Daten wir verarbeiten, wofür, wie lange, und welche Rechte Sie haben.",
    eyebrow: "Rechtliches",
    h1: "Datenschutzerklärung",
    heroImage: "montage-stahlkonstruktion-dach",
  },
  {
    file: "agb.html",
    path: "/agb",
    schema: "legal",
    noindex: true,
    updated: "2026-06-25",
    title: "AGB | G & B Reklamebau Graz",
    description:
      "Allgemeine Geschäftsbedingungen (AGB) von G & B Reklamebau für das Metalltechniker-Gewerbe gemäß österreichischem Recht (ABGB, UGB, KSchG).",
    eyebrow: "Rechtliches",
    h1: "Allgemeine Geschäftsbedingungen",
    heroImage: "montage-stahlkonstruktion-dach",
  },
  {
    file: "404.html",
    path: "/404",
    schema: "error",
    noindex: true,
    updated: "2026-12-23",
    title: "Seite nicht gefunden | G & B Reklamebau",
    description:
      "Diese Seite gibt es nicht (mehr). Hier finden Sie Leuchtreklame, Schilder und Metalltechnik von G & B Reklamebau in Graz.",
  },
];
