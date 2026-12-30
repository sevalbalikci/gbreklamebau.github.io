// Site-wide facts: one place for the URL, NAP (name, address, phone) and
// settings. Canonical tags, og:url, the sitemap, robots.txt, llms.txt and the
// structured data are all built from here by scripts/build.mjs.
//
// NAP must match the Google Business Profile exactly, character for character.

export const site = {
  // Canonical host: https, no www, no trailing slash. www.gbreklamebau.com and
  // http:// already 308-redirect here (Vercel + Cloudflare).
  url: "https://gbreklamebau.com",
  name: "G & B Reklamebau",
  // Sole trader, not in the Firmenbuch (no "e.U."): per the owner's letterhead
  legalName: "G & B Reklamebau",
  alternateName: "G&B Reklamebau",
  owner: "Göksal Balikci",
  ownerRole: "Inhaber, Werbe- und Metalltechniker",
  vatID: "ATU75610778",
  language: "de-AT",
  locale: "de_AT",

  phone: "+43 664 22 42 907", // shown on the page
  phoneE164: "+436642242907", // used in tel: links and schema
  whatsapp: "https://wa.me/436642242907",
  email: "office@gbreklamebau.com",
  address: {
    street: "Puchstraße 145, Tor 5",
    postalCode: "8055",
    city: "Graz",
    region: "Steiermark",
    country: "AT",
    countryName: "Österreich",
  },
  geo: { latitude: 47.063907, longitude: 15.43804 },
  mapsUrl: "https://maps.google.com/?q=Puchstra%C3%9Fe+145,+8055+Graz",
  hours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00", label: "Mo–Fr, 08:00–17:00" },

  // Where the business works. Graz is the home, not the limit.
  areaServed: [
    { "@type": "City", name: "Graz" },
    { "@type": "State", name: "Steiermark" },
    { "@type": "Country", name: "Österreich" },
  ],

  // Real profiles only. Add the Google Business Profile link (the "Teilen"
  // link from Google Maps) when you have it at hand; it goes into sameAs.
  sameAs: [
    "https://www.facebook.com/gbreklamebau/",
    // "https://maps.app.goo.gl/…",
  ],

  logo: "/assets/images/favicon/android-chrome-512x512.png",
  defaultOgImage: "/assets/img/og/home.jpg",

  // Google Tag Manager container ID, e.g. "GTM-ABC1234". While empty, no
  // tracking code and no cookie banner are output at all. See docs/TRACKING.md.
  gtmId: "GTM-PH89659S",

  // Starting prices on service pages ("ab € …"). Off until the owner approves
  // real figures: set each service's price in content/pages.mjs, then true.
  showPrices: false,

  // English version (/en/…). Facts above stay the same; only labels change.
  en: {
    language: "en",
    locale: "en_GB",
    ownerRole: "Owner, qualified sign maker and metalwork technician",
    hoursLabel: "Mon–Fri, 08:00–17:00",
    countryName: "Austria",
  },
};
