// English service pages (/en/<slug>), generated whole by scripts/build.mjs.
// Same fields and rules as content/services.mjs. de: slug of the German page.
// Galleries reuse the German photo lists, so a new photo is added only once
// (in content/services.mjs) and appears on both language versions.

import { services as servicesDe } from "../services.mjs";

const de = Object.fromEntries(servicesDe.map((s) => [s.slug, s]));
const photos = (slug) => de[slug].gallery.images;

export const services = [
  {
    slug: "illuminated-letters",
    de: "leuchtbuchstaben",
    teaser: "LED channel letters, halo-lit and 3D letters made from your logo, one of the most effective forms of business signage.",
    group: "werbetechnik",
    updated: "2026-12-28",
    keyword: "Illuminated letters",
    title: "Illuminated Letters & LED Channel Letters Graz | G & B",
    description:
      "Illuminated letters made to measure in Graz: LED channel letters, halo-lit and non-illuminated 3D letters. Production, installation and maintenance by one team.",
    navLabel: "Illuminated letters",
    eyebrow: "Illuminated letters for businesses in Graz and all of Austria",
    h1: "Illuminated letters and LED channel letters from Graz",
    lede:
      "G & B Reklamebau makes illuminated letters and LED channel letters to measure in Graz and installs them throughout Styria. Front-lit, halo-lit or non-illuminated: planning, production and installation come from one team.",
    heroImage: "leuchtbuchstaben-asm-auto-service-nacht",
    ogImage: "leuchtbuchstaben-asm-auto-service-nacht",
    serviceType: "Illuminated letters and LED channel letters",
    intro: {
      h2: "What are illuminated letters?",
      paragraphs: [
        "Illuminated letters are individually made 3D letters, lit from inside with LEDs and mounted directly on the facade or on a fascia panel. Because they catch the eye of passers-by day and night, illuminated letters are among the most effective forms of business signage.",
        "G & B Reklamebau makes every lettering from your logo and your typeface, with high-quality materials and energy-saving LED technology. From the pizzeria round the corner to the branch of an international brand: you will find examples from Graz further down.",
      ],
    },
    offer: {
      h2: "What kinds of illuminated letters are there?",
      items: [
        { h3: "Front-lit LED letters", p: "The acrylic face glows in the colour of your logo. The classic solution for lettering that needs to be read from a long distance." },
        { h3: "Halo-lit letters", p: "A closed face with the light falling on the wall behind. The halo looks refined and suits hairdressers, boutiques and law firms." },
        { h3: "Non-illuminated 3D letters", p: "Individual letters without their own lighting, for example for floodlit facades or for reception areas indoors." },
        { h3: "LED neon lettering", p: "Lettering with the look of classic neon tubes, using economical LED technology. Popular in restaurants, shop windows and interiors." },
        { h3: "On fascia, facade or roof", p: "Installed directly on the facade, on a fascia panel or as rooftop signage, with a substructure from our own metal workshop if needed." },
      ],
    },
    gallery: { h2: "Illuminated letters from Graz: examples", images: photos("leuchtbuchstaben") },
    price: { from: null, unit: "per lettering", note: "excl. 20 % VAT" },
    faq: "leuchtbuchstaben",
    related: {
      services: ["light-boxes", "business-signs"],
      posts: ["/en/blog/led-vs-neon-signs", "/en/blog/illuminated-sign-tips"],
    },
  },

  {
    slug: "light-boxes",
    de: "leuchtkasten",
    teaser: "Single or double-sided, as a projecting sign or pylon sign: acrylic, tension fabric and energy-saving LED technology.",
    group: "werbetechnik",
    updated: "2026-12-28",
    keyword: "Light boxes",
    title: "Custom Light Boxes & Light Box Signs, Graz | G & B",
    description:
      "Light boxes made to measure in Graz: single or double-sided, as projecting signs or pylon signs, with acrylic or tension fabric and LED. Installed in Styria.",
    navLabel: "Light boxes",
    eyebrow: "Light boxes for shops, restaurants and businesses",
    h1: "Light boxes made to measure from Graz",
    lede:
      "G & B Reklamebau makes light boxes in almost any size and shape: single or double-sided, as projecting signs, pylon signs or wall-mounted light boxes, with an acrylic or tension-fabric face and energy-saving LED technology. Made in Graz, installed throughout Styria.",
    heroImage: "leuchtkasten-asm-auto-service",
    ogImage: "leuchtkasten-asm-auto-service",
    serviceType: "Light boxes and pylon signs",
    intro: {
      h2: "When is a light box the right choice?",
      paragraphs: [
        "A light box is an illuminated sign with an evenly lit face. It works especially well when logo and text belong together on one surface, when a lot of information has to fit on the sign, such as a list of services, or when the design is going to change later.",
        "G & B Reklamebau makes light boxes in almost unlimited sizes and shapes, rectangular, round or in the outline of your logo, and installs them on the facade, a bracket or a pylon.",
      ],
    },
    offer: {
      h2: "Which light boxes do we make?",
      items: [
        { h3: "Wall-mounted light box", p: "Single-sided, flat on the facade above the entrance. With an acrylic or tension-fabric face and even LED lighting." },
        { h3: "Projecting sign", p: "A double-sided light box that sticks out at a right angle from the wall and can be read from both directions. Round, square or in the shape of your logo." },
        { h3: "Pylon and totem signs", p: "Free-standing signs with illuminated panels for one or several businesses, ideal for business parks, shopping centres and entrances." },
        { h3: "Light box with changeable graphics", p: "Tension fabric or snap frames, so offers and designs can be swapped without replacing the box." },
        { h3: "Illuminated signs indoors", p: "Illuminated signs above counters, tills and menu boards, so your offer stands out inside the shop too." },
      ],
    },
    gallery: { h2: "Light boxes from Graz: examples", images: photos("leuchtkasten") },
    price: { from: null, unit: "per light box", note: "excl. 20 % VAT" },
    faq: "leuchtkasten",
    related: {
      services: ["illuminated-letters", "business-signs"],
      posts: ["/en/blog/illuminated-sign-tips", "/en/blog/led-vs-neon-signs"],
    },
  },

  {
    slug: "business-signs",
    de: "firmenschilder",
    teaser: "Business, projecting and door signs as well as sign boards in standard formats or custom sizes, with brackets from our own workshop.",
    group: "werbetechnik",
    updated: "2026-12-28",
    keyword: "Business signs",
    title: "Business Signs & Sign Boards from Graz | G & B Reklamebau",
    description:
      "Business signs, projecting signs, door signs and sign boards from Graz, in standard formats or custom sizes. Installed, with brackets from our own workshop.",
    navLabel: "Business signs & boards",
    faqHeading: "Questions about business signs and sign boards",
    eyebrow: "Signs and sign boards for businesses in Styria",
    h1: "Business signs and sign boards from Graz",
    lede:
      "G & B Reklamebau makes business signs, projecting signs, door signs and sign boards in Graz, in standard formats or custom sizes, and installs them throughout Styria. Brackets and substructures come from our own metal workshop.",
    heroImage: "nasenschild-galliano-ristorante",
    ogImage: "firmenschild-auto-rieger",
    serviceType: "Business signs and sign boards",
    intro: {
      h2: "What makes a good business sign?",
      paragraphs: [
        "Above all, a business sign should leave a positive, lasting impression. To do that, it has to be legible from a distance, suit the building and still look good after years in the weather.",
        "G & B Reklamebau advises you on size, material and mounting position and shows you a visualisation in advance, so you see exactly what you will get before production starts.",
      ],
    },
    offer: {
      h2: "What kinds of signs and sign boards are there?",
      items: [
        { h3: "Facade signs", p: "Your logo and name clearly visible on the building, weatherproof and matched to the facade, also combined with individual letters." },
        { h3: "Projecting signs", p: "Signs on a bracket that project into the street. In the old town often the best solution, so people find you from both directions." },
        { h3: "Door and interior signs", p: "Door signs, wayfinding signs and logo signs for reception, dining room or office, also in a wood look or illuminated." },
        { h3: "Sign boards and large formats", p: "Printed sign boards in standard formats or custom sizes, up to large-format advertising on the building facade including substructure." },
        { h3: "Interior wall graphics", p: "Logos, lettering and designs directly on the wall, for example above counters and sales areas." },
      ],
    },
    gallery: { h2: "Business signs and sign boards from Graz: examples", images: photos("firmenschilder") },
    price: { from: null, unit: "per sign", note: "excl. 20 % VAT" },
    faq: "firmenschilder",
    related: {
      services: ["light-boxes", "window-graphics"],
      posts: ["/en/blog/illuminated-sign-tips"],
    },
  },

  {
    slug: "window-graphics",
    de: "fensterbeschriftung",
    teaser: "Cut vinyl in solid colours, digital print and frosted film for shop windows, glass doors and surfaces.",
    group: "werbetechnik",
    updated: "2026-12-28",
    keyword: "Window graphics",
    title: "Shop Window Graphics & Frosted Film, Graz | G & B",
    description:
      "Shop window lettering, frosted window film and surface graphics from Graz: cut vinyl or digital print, neatly applied on site in Styria by G & B Reklamebau.",
    navLabel: "Window graphics",
    eyebrow: "Window and surface graphics in Graz and Styria",
    h1: "Shop window lettering and window graphics from Graz",
    lede:
      "G & B Reklamebau applies lettering to shop windows, glass doors and surfaces in Graz and Styria: with solid-colour cut vinyl, digital print or frosted film for privacy. Design, production and application on site by one team.",
    heroImage: "schaufensterbeschriftung-fridda-maxx",
    ogImage: "schaufensterbeschriftung-fm",
    serviceType: "Shop window lettering and window graphics",
    intro: {
      h2: "Why shop window lettering?",
      paragraphs: [
        "The shop window is often a shop's most affordable advertising space: passers-by see your logo, opening hours and offer right at eye level. With vinyl, shop window lettering is quick to produce and easy to change later.",
        "Besides shop windows, G & B Reklamebau also applies graphics to glass doors, partitions and interior walls, from a single logo to an entire facade.",
      ],
    },
    offer: {
      h2: "What we apply graphics to",
      items: [
        { h3: "Shop window lettering", p: "Logo, name and services in solid-colour cut vinyl. Clear, durable and in your brand colours." },
        { h3: "Digital print on film", p: "Photos, gradients and full-surface designs for shop windows, promotions and seasonal campaigns." },
        { h3: "Frosted and privacy film", p: "Protects offices, practices and washrooms from view while still letting light through, with lettering or a pattern if you like." },
        { h3: "Door and opening-hours lettering", p: "Opening hours, contact details and notices on the entrance door, neatly set and easy to read." },
        { h3: "Surface and wall graphics", p: "Film for walls, counters and furniture indoors, matched to your corporate design." },
      ],
    },
    gallery: { h2: "Window graphics from Graz: examples", images: photos("fensterbeschriftung") },
    price: { from: null, unit: "per shop window", note: "excl. 20 % VAT" },
    faq: "fensterbeschriftung",
    related: {
      services: ["business-signs", "illuminated-letters"],
      posts: ["/en/blog/illuminated-sign-tips"],
    },
  },

  {
    slug: "railings",
    de: "gelaender",
    teaser: "Stair, balcony and glass railings in stainless steel, steel and glass, planned and installed to measure.",
    group: "metalltechnik",
    updated: "2026-12-28",
    keyword: "Railings",
    title: "Stainless Steel, Glass & Steel Railings, Graz | G & B",
    description:
      "Stair railings, balcony railings and glass balustrades made to measure in Graz, for indoors and outdoors. Made and installed by a metalwork technician.",
    navLabel: "Railings",
    eyebrow: "Railings for homes and businesses in Graz and Styria",
    h1: "Railings made to measure from Graz: stainless steel, glass and steel",
    lede:
      "G & B Metalltechnik plans, makes and installs railings to measure in Graz and Styria: stair railings, balcony and terrace railings, glass balustrades and railings on garden walls, in steel, stainless steel and glass, for indoors and outdoors.",
    heroImage: "balkongelaender-glas-wohnhaus",
    ogImage: "stiegengelaender-glas-edelstahl",
    serviceType: "Railings and stair railings",
    intro: {
      h2: "Which railing suits your home?",
      paragraphs: [
        "Railings from G & B Metalltechnik are suitable for indoor and outdoor use. They provide safety and good-looking solutions for stairs, balconies, terraces, galleries or garden walls.",
        "Every railing is planned individually: together we choose the material, infill and finish, so the railing suits your home and meets the applicable requirements.",
      ],
    },
    offer: {
      h2: "Which railings do we make?",
      items: [
        { h3: "Stair railings", p: "For indoor and outdoor stairs, with a stainless steel or steel handrail and an infill of your choice. Adds safety and a stylish look to the staircase." },
        { h3: "Balcony and terrace railings", p: "Weatherproof in stainless steel or galvanised and coated steel, with glass, perforated sheet or bar infill." },
        { h3: "Glass balustrades", p: "Clear or frosted glass in stainless steel fittings for plenty of light and an open view, or as a privacy screen." },
        { h3: "Outdoor stairs with railings", p: "Steel staircases with railings and a canopy if required, made in our own workshop." },
        { h3: "Railings on garden walls", p: "Fall protection and boundaries on walls and retaining walls, matched to the fence or the house." },
      ],
    },
    process: [
      { h3: "Consultation", p: "We discuss your wishes, materials and budget, on site if you like." },
      { h3: "Measuring and planning", p: "We take the measurements and plan the railing with you down to the last detail." },
      { h3: "Fabrication", p: "Made in our workshop in Graz, from steel, stainless steel and glass." },
      { h3: "Installation", p: "We install the railing at your property and remain available for maintenance afterwards." },
    ],
    gallery: { h2: "Railings from Graz: examples", images: photos("gelaender") },
    price: { from: null, unit: "per running metre", note: "excl. 20 % VAT" },
    faq: "gelaender",
    related: {
      services: [],
      posts: ["/en/blog/metalwork-trends-2026"],
    },
  },
];
