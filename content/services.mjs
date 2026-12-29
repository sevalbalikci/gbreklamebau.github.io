// Service pages. Each entry becomes /<slug> (file <slug>.html), built by
// scripts/build.mjs from the template in scripts/build.mjs → renderService().
// Do not edit the generated HTML files; edit this file and run the build.
//
// Every entry MUST have its own intro, offer items, gallery, FAQ set and
// related links (the build fails otherwise). Pages that only swap a word are
// doorway pages and break Google's spam policy.
//
// Length limits (checked by the build):
//   title        ≤ 60 characters, keyword part before " | " ≤ 47
//   description  120–160 characters
//   h1           one per page, contains the primary keyword
//   lede         1–3 sentences: business, service, area in full words
//
// Prices: price.from stays null until the owner approves a figure. Nothing is
// shown while site.showPrices is false (content/site.mjs).

export const services = [
  {
    slug: "leuchtbuchstaben",
    teaser: "LED-Einzelbuchstaben, hinterleuchtete und 3D-Buchstaben nach Ihrem Logo, eine der wirkungsvollsten Formen der Firmenwerbung.",
    group: "werbetechnik",
    updated: "2026-12-23",
    keyword: "Leuchtbuchstaben",
    title: "Leuchtbuchstaben & LED-Einzelbuchstaben Graz | G & B",
    description:
      "Leuchtbuchstaben nach Maß aus Graz: LED-Einzelbuchstaben, hinterleuchtete und unbeleuchtete 3D-Buchstaben. Fertigung, Montage und Wartung aus einer Hand.",
    navLabel: "Leuchtbuchstaben",
    eyebrow: "Leuchtbuchstaben für Unternehmen in Graz und ganz Österreich",
    h1: "Leuchtbuchstaben und LED-Einzelbuchstaben aus Graz",
    lede:
      "G & B Reklamebau fertigt Leuchtbuchstaben und LED-Einzelbuchstaben nach Maß in Graz und montiert sie in der ganzen Steiermark. Frontleuchtend, hinterleuchtet oder unbeleuchtet: Planung, Produktion und Montage kommen aus einer Hand.",
    heroImage: "leuchtbuchstaben-asm-auto-service-nacht",
    ogImage: "leuchtbuchstaben-asm-auto-service-nacht",
    serviceType: "Leuchtbuchstaben und LED-Einzelbuchstaben",
    intro: {
      h2: "Was sind Leuchtbuchstaben?",
      paragraphs: [
        "Leuchtbuchstaben sind einzeln gefertigte 3D-Buchstaben, die mit LED von innen beleuchtet werden und direkt an der Fassade oder auf einer Blende sitzen. Weil sie bei Tag und Nacht viele Passanten auf ein Geschäft aufmerksam machen, gehören Leuchtbuchstaben zu den wirkungsvollsten Formen der Firmenwerbung.",
        "G & B Reklamebau fertigt jeden Schriftzug nach Ihrem Logo und Ihrer Schrift, mit hochwertigen Materialien und energiesparender LED-Technik. Von der Pizzeria ums Eck bis zur Filiale einer internationalen Marke: Beispiele aus Graz sehen Sie weiter unten.",
      ],
    },
    offer: {
      h2: "Welche Leuchtbuchstaben gibt es?",
      items: [
        { h3: "Frontleuchtende LED-Buchstaben", p: "Die Front aus Acrylglas leuchtet in der Farbe Ihres Logos. Die klassische Lösung für Schriftzüge, die man auch aus großer Entfernung lesen soll." },
        { h3: "Hinterleuchtete Buchstaben", p: "Geschlossene Front, das Licht fällt auf die Wand dahinter. Der Lichtkranz wirkt edel und passt zu Friseuren, Boutiquen und Kanzleien." },
        { h3: "Unbeleuchtete 3D-Buchstaben", p: "Einzelbuchstaben ohne eigene Beleuchtung, etwa für Fassaden, die angestrahlt werden, oder für Empfangsbereiche im Innenraum." },
        { h3: "LED-Neon-Schriftzüge", p: "Schriftzüge im Look klassischer Neonröhren, mit sparsamer LED-Technik. Beliebt in der Gastronomie, im Schaufenster und im Innenraum." },
        { h3: "Auf Blende, Fassade oder Dach", p: "Montage direkt an der Fassade, auf einer Fassadenblende oder als Dachwerbung, bei Bedarf mit Unterkonstruktion aus der eigenen Metallwerkstatt." },
      ],
    },
    gallery: {
      h2: "Leuchtbuchstaben aus Graz: Beispiele",
      images: [
        "leuchtreklame-pizzeria-mirano-fassade-nacht",
        "leuchtbuchstaben-asm-auto-service-nacht",
        "gruber-reisen-leuchtbuchstaben-nacht",
        "gruber-reisebuero-leuchtbuchstaben-nacht",
        "hinterleuchtete-buchstaben-martinas-friseurstuebchen",
        "leuchtbuchstaben-einrichtungsstudio-enderle",
        "apotheken-a-leuchtreklame-st-josef-nacht",
        "leuchtbuchstaben-star-reisen-nacht",
        "leuchtbuchstaben-pizzeria-sinabel-dach",
        "leuchtbuchstaben-mammamia-gastromoebel",
        "leuchtbuchstaben-beyti-restaurant",
        "leuchtbuchstaben-griffen-kebaphaus-pizza",
        "led-neon-schriftzug-friddas-garden",
        "3d-buchstaben-ak-creativ-malerbetrieb",
        "gruber-reisen-fassade-nacht",
        "gruber-reisen-leuchtbuchstaben-tag",
      ],
    },
    price: { from: null, unit: "pro Schriftzug", note: "exkl. 20 % USt." },
    faq: "leuchtbuchstaben",
    related: {
      services: ["leuchtkasten", "firmenschilder"],
      posts: ["/blog/led-vs-traditionell", "/blog/tipps-lichtwerbung"],
    },
  },

  {
    slug: "leuchtkasten",
    teaser: "Ein- oder doppelseitig, als Nasenschild oder Werbepylon: Plexiglas, Spanntuch und energiesparende LED-Technik.",
    group: "werbetechnik",
    updated: "2026-12-23",
    keyword: "Leuchtkasten",
    title: "Leuchtkasten anfertigen lassen, Graz | G & B Reklamebau",
    description:
      "Leuchtkästen nach Maß aus Graz: ein- oder doppelseitig, als Nasenschild oder Werbepylon, mit Plexiglas oder Spanntuch und LED. Montage in der Steiermark.",
    navLabel: "Leuchtkästen",
    eyebrow: "Leuchtkästen für Geschäfte, Gastronomie und Gewerbe",
    h1: "Leuchtkästen nach Maß aus Graz",
    lede:
      "G & B Reklamebau fertigt Leuchtkästen in fast jeder Größe und Form: ein- oder doppelseitig, als Nasenschild, Werbepylon oder Wandleuchtkasten, mit Front aus Plexiglas oder Spanntuch und energiesparender LED-Technik. Gefertigt in Graz, montiert in der ganzen Steiermark.",
    heroImage: "leuchtkasten-asm-auto-service",
    ogImage: "leuchtkasten-asm-auto-service",
    serviceType: "Leuchtkästen und Werbepylone",
    intro: {
      h2: "Wann ist ein Leuchtkasten die richtige Wahl?",
      paragraphs: [
        "Ein Leuchtkasten ist eine beleuchtete Werbefläche mit gleichmäßig ausgeleuchteter Front. Er passt besonders gut, wenn Logo und Schrift auf einer Fläche zusammenstehen, wenn viel Information auf das Schild muss, etwa eine Leistungsübersicht, oder wenn das Motiv später wechseln soll.",
        "G & B Reklamebau fertigt Leuchtkästen in fast unbegrenzten Größen und Formen, rechteckig, rund oder als Kontur Ihres Logos, und übernimmt die Montage an Fassade, Ausleger oder Stele.",
      ],
    },
    offer: {
      h2: "Welche Leuchtkästen fertigen wir?",
      items: [
        { h3: "Wandleuchtkasten", p: "Einseitig, flach an der Fassade über dem Eingang. Mit Front aus Plexiglas oder Spanntuch und gleichmäßiger LED-Ausleuchtung." },
        { h3: "Nasenschild", p: "Doppelseitiger Leuchtkasten, der im rechten Winkel von der Wand absteht und aus beiden Gehrichtungen lesbar ist. Rund, eckig oder in Logoform." },
        { h3: "Werbepylon und Stele", p: "Freistehende Werbeträger mit beleuchteten Feldern für einen oder mehrere Betriebe, ideal für Gewerbeparks, Einkaufszentren und Einfahrten." },
        { h3: "Leuchtkasten mit Wechselmotiv", p: "Spanntuch oder Wechselrahmen, damit sich Angebote und Motive tauschen lassen, ohne den Kasten zu ersetzen." },
        { h3: "Leuchtschilder im Innenraum", p: "Beleuchtete Schilder über Theken, Kassen und Menüboards, damit Ihr Angebot auch im Geschäft auffällt." },
      ],
    },
    gallery: {
      h2: "Leuchtkästen aus Graz: Beispiele",
      images: [
        "leuchtkasten-asm-auto-service",
        "leuchtkasten-go-west-herrenfriseur",
        "leuchtkasten-s-oliver-fassade",
        "leuchtkasten-ekono-hotel-nacht",
        "nasenschild-ekono-hotel",
        "nasenschild-trenta-restaurant",
        "werbepylon-derman-grillhouse",
        "werbepylon-gewerbepark",
        "werbepylon-gewerbepark-nacht",
        "werbepylon-chili-cafe-burger-bar",
        "leuchtschild-frozen-yogurt-acai-bowl",
        "leuchtschild-martinas-friseurstuebchen-nacht",
        "leuchtschrift-caffe-theke",
      ],
    },
    price: { from: null, unit: "pro Leuchtkasten", note: "exkl. 20 % USt." },
    faq: "leuchtkasten",
    related: {
      services: ["leuchtbuchstaben", "firmenschilder"],
      posts: ["/blog/tipps-lichtwerbung", "/blog/led-vs-traditionell"],
    },
  },

  {
    slug: "firmenschilder",
    teaser: "Firmen-, Nasen- und Türschilder sowie Werbetafeln im Standardformat oder in Sondergrößen, mit Halterung aus eigener Werkstatt.",
    group: "werbetechnik",
    updated: "2026-12-23",
    keyword: "Firmenschild",
    title: "Firmenschilder & Werbetafeln aus Graz | G & B Reklamebau",
    description:
      "Firmenschilder, Nasenschilder, Türschilder und Werbetafeln aus Graz, im Standardformat oder in Sondergrößen. Mit Montage und Halterung aus eigener Werkstatt.",
    navLabel: "Firmenschilder & Werbetafeln",
    eyebrow: "Schilder und Werbetafeln für Unternehmen in der Steiermark",
    h1: "Firmenschilder und Werbetafeln aus Graz",
    lede:
      "G & B Reklamebau fertigt Firmenschilder, Nasenschilder, Türschilder und Werbetafeln in Graz, im Standardformat oder in Sondergrößen, und montiert sie in der ganzen Steiermark. Halterungen und Unterkonstruktionen kommen aus der eigenen Metallwerkstatt.",
    heroImage: "nasenschild-galliano-ristorante",
    ogImage: "firmenschild-auto-rieger",
    serviceType: "Firmenschilder und Werbetafeln",
    intro: {
      h2: "Was macht ein gutes Firmenschild aus?",
      paragraphs: [
        "Ein Firmenschild soll vor allem eines: einen positiven, bleibenden Eindruck hinterlassen. Dafür muss es aus der Entfernung lesbar sein, zum Gebäude passen und auch nach Jahren im Wetter noch gut aussehen.",
        "G & B Reklamebau berät Sie zu Größe, Material und Montageort und zeigt Ihnen vorab eine Visualisierung, damit Sie vor der Produktion genau sehen, was Sie bekommen.",
      ],
    },
    offer: {
      h2: "Welche Schilder und Werbetafeln gibt es?",
      items: [
        { h3: "Firmenschilder für die Fassade", p: "Ihr Logo und Name gut sichtbar am Gebäude, wetterfest und passend zur Fassade, auch als Kombination mit Einzelbuchstaben." },
        { h3: "Nasenschilder", p: "Schilder an einem Ausleger, die in die Gasse ragen. In der Altstadt oft die beste Lösung, damit man Sie aus beiden Richtungen findet." },
        { h3: "Tür- und Innenschilder", p: "Türschilder, Wegweiser und Logo-Schilder für Empfang, Gastraum oder Büro, auch in Holzoptik oder mit Beleuchtung." },
        { h3: "Werbetafeln und Großflächen", p: "Bedruckte Werbetafeln im Standardformat oder in Sondergrößen, bis zur großformatigen Werbefläche an der Hausfassade samt Unterkonstruktion." },
        { h3: "Wandbeschriftung im Innenraum", p: "Logos, Schriftzüge und Motive direkt auf der Wand, zum Beispiel über Theken und Verkaufsflächen." },
      ],
    },
    gallery: {
      h2: "Firmenschilder und Werbetafeln aus Graz: Beispiele",
      images: [
        "nasenschild-galliano-ristorante",
        "firmenschild-auto-rieger",
        "handyhouse-portalschild",
        "burger-studio-fassadenschild-kapfenberg",
        "firmenschild-vigo",
        "fassadenschild-pizzeria-due-amici",
        "fassadenbeschriftung-curry-hawi",
        "nasenschild-trenta-ecke",
        "tuerschild-fridda-maxx-private-rooms",
        "innenschild-pizzeria-mirano",
        "wandschild-trenta-restaurant",
        "werbetafel-fassade-bargeld",
        "burger-studio-werbetafel-kapfenberg",
        "werbetafel-unterkonstruktion-metall",
        "wandbeschriftung-muki-baeckerei",
        "gruber-reisen-fassadenbeschriftung-tag",
        "burger-studio-hinweisschild",
      ],
    },
    price: { from: null, unit: "pro Schild", note: "exkl. 20 % USt." },
    faq: "firmenschilder",
    related: {
      services: ["leuchtkasten", "fensterbeschriftung"],
      posts: ["/blog/tipps-lichtwerbung"],
    },
  },

  {
    slug: "fensterbeschriftung",
    teaser: "Durchgefärbte Folien im Plottverfahren, Digitaldruck und Milchglasfolie für Schaufenster, Glastüren und Objekte.",
    group: "werbetechnik",
    updated: "2026-12-23",
    keyword: "Schaufensterbeschriftung",
    title: "Schaufensterbeschriftung & Glasdekor, Graz | G & B",
    description:
      "Schaufensterbeschriftung, Milchglasfolie und Objektbeklebung aus Graz: Folien im Plottverfahren oder Digitaldruck, sauber verklebt vor Ort in der Steiermark.",
    navLabel: "Fensterbeschriftung",
    eyebrow: "Fenster- und Objektbeklebung in Graz und der Steiermark",
    h1: "Schaufensterbeschriftung und Fensterbeklebung aus Graz",
    lede:
      "G & B Reklamebau beschriftet Schaufenster, Glastüren und Objekte in Graz und der Steiermark: mit durchgefärbten Folien im Plottverfahren, mit Digitaldruck oder mit Milchglasfolie als Sichtschutz. Gestaltung, Produktion und Verklebung vor Ort aus einer Hand.",
    heroImage: "schaufensterbeschriftung-fridda-maxx",
    ogImage: "schaufensterbeschriftung-fm",
    serviceType: "Schaufensterbeschriftung und Fensterbeklebung",
    intro: {
      h2: "Warum eine Schaufensterbeschriftung?",
      paragraphs: [
        "Das Schaufenster ist oft die günstigste Werbefläche eines Geschäfts: Passanten sehen Logo, Öffnungszeiten und Angebot direkt auf Augenhöhe. Mit Folie lässt sich eine Schaufensterbeschriftung schnell umsetzen und bei Bedarf wieder ändern.",
        "Neben Schaufenstern beklebt G & B Reklamebau auch Glastüren, Trennwände und Wände im Innenraum, vom einzelnen Logo bis zur ganzen Fassade.",
      ],
    },
    offer: {
      h2: "Was wir bekleben",
      items: [
        { h3: "Schaufensterbeschriftung", p: "Logo, Name und Leistungen aus durchgefärbter Folie im Plottverfahren. Klar, langlebig und in Ihren Firmenfarben." },
        { h3: "Digitaldruck auf Folie", p: "Fotos, Farbverläufe und vollflächige Motive für Schaufenster, Aktionen und Saisonwerbung." },
        { h3: "Milchglas- und Sichtschutzfolie", p: "Schützt Büros, Praxen und Sanitärräume vor Einblicken und lässt trotzdem Licht durch, auf Wunsch mit Schrift oder Muster." },
        { h3: "Tür- und Öffnungszeitenbeschriftung", p: "Öffnungszeiten, Kontaktdaten und Hinweise auf der Eingangstür, sauber gesetzt und gut lesbar." },
        { h3: "Objekt- und Wandbeklebung", p: "Folien für Wände, Theken und Möbel im Innenraum, passend zu Ihrem Erscheinungsbild." },
      ],
    },
    gallery: {
      h2: "Fensterbeschriftung aus Graz: Beispiele",
      images: [
        "schaufensterbeschriftung-fridda-maxx",
        "schaufensterbeschriftung-fm",
        "glasdekor-folie-wc-beschriftung",
        "burger-studio-glastuer-folie",
        "einzelbuchstaben-succi",
        "fassadenbeschriftung-derman-fleischmarkt",
        "wandbeschriftung-derman-fleischmarkt",
      ],
    },
    price: { from: null, unit: "pro Schaufenster", note: "exkl. 20 % USt." },
    faq: "fensterbeschriftung",
    related: {
      services: ["firmenschilder", "leuchtbuchstaben"],
      posts: ["/blog/tipps-lichtwerbung"],
    },
  },

  {
    slug: "gelaender",
    teaser: "Stiegen-, Balkon- und Glasgeländer aus Edelstahl, Stahl und Glas, nach Maß geplant und montiert.",
    group: "metalltechnik",
    updated: "2026-12-23",
    keyword: "Geländer",
    title: "Geländer aus Edelstahl, Glas & Stahl, Graz | G & B",
    description:
      "Stiegengeländer, Balkongeländer und Glasgeländer nach Maß aus Graz, für innen und außen. Gefertigt und montiert vom Metalltechniker. Kostenlose Beratung.",
    navLabel: "Geländer",
    eyebrow: "Geländer für Wohnhäuser und Gewerbe in Graz und der Steiermark",
    h1: "Geländer nach Maß aus Graz: Edelstahl, Glas und Stahl",
    lede:
      "G & B Metalltechnik plant, fertigt und montiert Geländer nach Maß in Graz und der Steiermark: Stiegengeländer, Balkon- und Terrassengeländer, Glasgeländer und Geländer auf Gartenmauern, aus Stahl, Edelstahl und Glas, für innen und außen.",
    heroImage: "balkongelaender-glas-wohnhaus",
    ogImage: "stiegengelaender-glas-edelstahl",
    serviceType: "Geländer und Stiegengeländer",
    intro: {
      h2: "Welches Geländer passt zu Ihrem Haus?",
      paragraphs: [
        "Die Geländer von G & B Metalltechnik eignen sich für den Innen- und Außenbereich. Sie bieten Sicherheit und zugleich ästhetische Lösungen für Stiegen, Balkone, Terrassen, Galerien oder Gartenmauern.",
        "Jedes Geländer wird individuell geplant: Gemeinsam wählen wir Material, Füllung und Oberfläche, damit das Geländer zu Ihrem Haus passt und die geltenden Vorgaben erfüllt.",
      ],
    },
    offer: {
      h2: "Welche Geländer fertigen wir?",
      items: [
        { h3: "Stiegengeländer", p: "Für Stiegen innen und außen, mit Handlauf aus Edelstahl oder Stahl und einer Füllung nach Wahl. Verleiht der Stiege Sicherheit und eine stilvolle Optik." },
        { h3: "Balkon- und Terrassengeländer", p: "Wetterfest aus Edelstahl oder verzinktem und beschichtetem Stahl, mit Glas-, Lochblech- oder Stabfüllung." },
        { h3: "Glasgeländer", p: "Klarglas oder Milchglas in Edelstahlhaltern für viel Licht und freie Sicht, oder als Sichtschutz." },
        { h3: "Außenstiegen mit Geländer", p: "Stahlstiegen samt Geländer und auf Wunsch Überdachung, gefertigt in der eigenen Werkstatt." },
        { h3: "Geländer auf Gartenmauern", p: "Absturzsicherung und Abgrenzung auf Mauern und Stützwänden, passend zum Zaun oder zum Haus." },
      ],
    },
    process: [
      { h3: "Beratung", p: "Wir besprechen Ihre Wünsche, Materialien und das Budget, gerne direkt vor Ort." },
      { h3: "Aufmaß und Planung", p: "Wir nehmen die Maße auf und planen das Geländer mit Ihnen bis ins Detail." },
      { h3: "Fertigung", p: "Gefertigt in unserer Werkstatt in Graz, aus Stahl, Edelstahl und Glas." },
      { h3: "Montage", p: "Wir montieren das Geländer bei Ihnen und sind auch danach für Wartung da." },
    ],
    gallery: {
      h2: "Geländer aus Graz: Beispiele",
      images: [
        "balkongelaender-glas-wohnhaus",
        "stiegengelaender-glas-edelstahl",
        "balkongelaender-anthrazit-wohnhaus",
        "aussenstiege-stahl-ueberdachung",
        "balkongelaender-glas-edelstahl",
        "gelaender-lochblech-anthrazit",
        "glasgelaender-edelstahl-eingang",
        "aussenstiege-gelaender-wohnhaus",
        "vordach-gelaender-supermarkt",
      ],
    },
    price: { from: null, unit: "pro Laufmeter", note: "exkl. 20 % USt." },
    faq: "gelaender",
    related: {
      services: [],
      posts: ["/blog/metalltechnik-trends"],
    },
  },
];
