// English FAQ sets. Same keys, rules and facts as content/faqs.mjs; links
// point to the English pages (/en/…). Rendered as visible HTML and as FAQPage
// structured data from the same text.

const PHONE = '<a href="tel:+436642242907">+43 664 22 42 907</a>';

export const faqs = {
  home: [
    {
      q: "How much does an illuminated sign cost in Graz?",
      a: `The price of an illuminated sign depends on its size, materials, lighting and installation effort. G & B Reklamebau will prepare a <a href="/en/contact">free, no-obligation quote</a> for you.`,
    },
    {
      q: "How long does it take to make an illuminated sign?",
      a: "Delivery usually takes from 7 working days after order confirmation. For larger projects we agree the exact timeline during the consultation.",
    },
    {
      q: "Does G & B Reklamebau also work outside Graz?",
      a: "Yes. G & B Reklamebau installs in Graz and throughout Styria and delivers across Austria to businesses, advertising agencies and private customers.",
    },
    {
      q: "What products does G & B Reklamebau offer?",
      a: `<a href="/en/illuminated-letters">LED channel letters</a>, <a href="/en/light-boxes">light boxes</a>, illuminated signage, <a href="/en/business-signs">business signs and sign boards</a>, <a href="/en/window-graphics">window and surface graphics</a> and <a href="/en/metalwork">metalwork</a> such as railings, stairs and custom structures.`,
    },
    {
      q: "Do you also handle installation and maintenance?",
      a: "Yes. G & B Reklamebau handles planning, production, installation and maintenance of your sign from one source and is still there for inspections and repairs after installation.",
    },
  ],

  // The /en/faq page, grouped
  faqPage: [
    {
      category: "Prices & quotes",
      items: [
        {
          q: "How much does an illuminated sign cost?",
          a: `The cost depends on size, materials and design. A simple business sign starts at a few hundred euros; elaborate LED channel letters or light boxes can cost more depending on scope. We are happy to prepare a <a href="/en/contact">free, no-obligation quote</a>.`,
        },
        {
          q: "Is the initial consultation free?",
          a: `Yes, the consultation is completely free and without obligation. Simply call us on ${PHONE} or write to us using the <a href="/en/contact">contact form</a>.`,
        },
        {
          q: "Are there volume discounts for larger orders?",
          a: "For larger projects or bulk orders we are happy to discuss individual terms. Contact us for a tailored quote.",
        },
      ],
    },
    {
      category: "Products & production",
      items: [
        {
          q: "What products do you offer?",
          a: `Our range includes:
              <ul>
                <li><a href="/en/illuminated-letters">LED channel letters &amp; illuminated letters</a></li>
                <li><a href="/en/light-boxes">Light boxes</a> (acrylic, tension fabric, LED)</li>
                <li><a href="/en/business-signs">Advertising signs, business signs and sign boards</a></li>
                <li><a href="/en/window-graphics">Window &amp; surface graphics</a></li>
                <li>Facade lettering</li>
                <li><a href="/en/metalwork">Metalwork</a></li>
              </ul>
              You will find all services in the <a href="/en/signage">signage overview</a>.`,
        },
        {
          q: "Can you make custom sizes and individual shapes?",
          a: "Yes. We make light boxes and signs in almost unlimited sizes and shapes to your requirements. Simply send us your dimensions or a design concept.",
        },
        {
          q: "What are the advantages of LED illuminated signs over traditional ones?",
          a: `LED signs use up to 80 % less energy, last much longer (50,000+ hours), need hardly any maintenance and give brighter, more even lighting. More in our <a href="/en/blog/led-vs-neon-signs">LED vs. neon comparison</a>.`,
        },
      ],
    },
    {
      category: "Delivery & installation",
      items: [
        {
          q: "How long do production and delivery take?",
          a: "The standard delivery time is from 7 working days after order confirmation. For larger or complex projects the exact timeline is agreed during the consultation.",
        },
        {
          q: "Do you also deliver outside Graz?",
          a: "Yes, we deliver across Austria to private customers, businesses and advertising agencies.",
        },
        {
          q: "Do you also handle installation?",
          a: "Yes, on request we handle the complete installation of your sign on site in Graz and Styria. Just ask us.",
        },
      ],
    },
    {
      category: "Metalwork",
      items: [
        {
          q: "What metalwork services do you offer?",
          a: `We offer professional metalworking for trade and industry, including welding (MIG/MAG, TIG), grinding, bending, drilling and the fabrication of individual metal structures and parts. More on the <a href="/en/metalwork">metalwork</a> page.`,
        },
        {
          q: "Which materials do you work with?",
          a: "We work with steel, stainless steel, aluminium and other metals. If you have specific material requirements, just ask us: we will find the right solution for every project.",
        },
        {
          q: "Do you also make one-offs and prototypes?",
          a: "Yes, we make one-offs and prototypes as well as small series. Every job is discussed individually and carried out precisely.",
        },
        {
          q: "Can I combine metalwork and signage in one order?",
          a: "Yes. As a qualified sign maker and metalwork technician, G & B Reklamebau offers both from one source, for example metal structures to carry illuminated signs or advertising signs. That saves time and money.",
        },
      ],
    },
    {
      category: "Maintenance & service",
      items: [
        {
          q: "Do you offer maintenance and repairs?",
          a: "Yes. Even after your job is finished we are available for maintenance, repairs and aftercare. Contact us at any time.",
        },
        {
          q: "How can I arrange a consultation?",
          a: `You can reach us by phone on ${PHONE}, by email at <a href="mailto:office@gbreklamebau.com">office@gbreklamebau.com</a> or via the <a href="/en/contact">contact form</a>. We will get back to you as soon as possible.`,
        },
      ],
    },
  ],

  leuchtbuchstaben: [
    {
      q: "How much do illuminated letters cost?",
      a: "The price of illuminated letters depends mainly on the letter height, the number of characters, the material, the type of lighting and the installation effort. With your logo and a photo of the facade, G & B Reklamebau will prepare a free, no-obligation quote.",
    },
    {
      q: "How big do illuminated letters need to be to read well?",
      a: "As a rule of thumb: about 2.5 cm of letter height per metre of reading distance. If your lettering should be legible from 20 metres, the letters should be at least 50 cm high. We check this for your location during the consultation.",
    },
    {
      q: "What is the difference between front-lit and halo-lit letters?",
      a: "Front-lit letters shine through an acrylic face and are easy to read even from a long distance. Halo-lit letters have a closed face and cast their light onto the wall behind, creating a subtle halo. G & B Reklamebau makes both with LEDs.",
    },
    {
      q: "Do I need a permit for illuminated letters on the facade?",
      a: "That depends on size, location and municipality: signs on facades may need to be notified or approved, additional rules protecting the townscape apply in Graz's old town, and for rented premises you need the owner's consent. G & B Reklamebau supports you with visualisations and technical details.",
    },
    {
      q: "How long does it take until installation?",
      a: "Production usually takes from 7 working days after order confirmation. G & B Reklamebau installs in Graz and Styria itself and ships across Austria.",
    },
  ],

  leuchtkasten: [
    {
      q: "Single or double-sided light box: which suits me?",
      a: "A single-sided light box sits flat on the facade and suits lettering above the entrance. A double-sided light box projects from the wall at a right angle as a projecting sign and can be read by passers-by from both directions.",
    },
    {
      q: "Acrylic or tension fabric?",
      a: "Acrylic (Plexiglas) is the classic face for small and medium-sized light boxes and for routed logos. Tension fabric suits large surfaces because it has no visible joins and the graphic can be replaced later.",
    },
    {
      q: "Can I change the graphic later?",
      a: "Yes. With tension-fabric light boxes and light boxes with snap frames, G & B Reklamebau only replaces the face or the graphic; the box and lighting stay.",
    },
    {
      q: "How long does the LED lighting of a light box last?",
      a: "Modern LED modules reach up to 50,000 operating hours and use far less electricity than fluorescent tubes. If a module does fail, G & B Reklamebau takes care of the repair.",
    },
    {
      q: "Do you also make pylon signs and totems?",
      a: "Yes. Pylon signs and totems with illuminated panels for one or several businesses are part of our range; the substructure comes from our own metal workshop.",
    },
  ],

  firmenschilder: [
    {
      q: "What are business signs made of?",
      a: "That depends on use and budget: outdoors, for example, weatherproof aluminium composite panels; indoors also acrylic or a wood look. G & B Reklamebau advises you on which material will stay looking good at your location.",
    },
    {
      q: "Are sign boards also available in custom sizes?",
      a: "Yes. G & B Reklamebau prints sign boards in standard formats or custom sizes to your dimensions, from a board on a fence to large-format advertising on a building facade.",
    },
    {
      q: "Who builds the bracket or substructure?",
      a: "We do it ourselves. Because G & B Reklamebau is also a metal workshop, brackets for projecting signs, frames and substructures for large boards come from the same team as the sign.",
    },
    {
      q: "How long does it take to make a business sign?",
      a: "Usually from 7 working days after order confirmation. We install in Graz and Styria and ship across Austria.",
    },
  ],

  fensterbeschriftung: [
    {
      q: "Cut vinyl or digital print: what is the difference?",
      a: "With cut vinyl, lettering and logos are cut from solid-colour film, ideal for clear, single-colour lettering. Digital print suits photos, gradients and full-surface designs.",
    },
    {
      q: "Do you also offer privacy and frosted film?",
      a: "Yes. Frosted film (glass decor film) protects offices, practices and washrooms from view while still letting light through. With cut-out lettering or patterns if you like.",
    },
    {
      q: "Can the film be removed again?",
      a: "Yes, window films can usually be removed again, for example when a tenant changes or for a new promotion.",
    },
    {
      q: "Do you apply the film on site?",
      a: "Yes. In Graz and Styria, G & B Reklamebau applies graphics to shop windows, glass doors, walls and other surfaces directly on site.",
    },
  ],

  metalltechnik: [
    {
      q: "What metalwork does G & B Metalltechnik take on?",
      a: `Railings and stair railings, stairs, gates, carports, canopies, decorative metalwork and custom structures, as well as welding (MIG/MAG, TIG), grinding, bending and drilling. More about railings on the <a href="/en/railings">railings made to measure</a> page.`,
    },
    {
      q: "Which materials do you work with?",
      a: "Steel, stainless steel, aluminium and other metals, combined with glass or perforated sheet on request.",
    },
    {
      q: "Do you also make one-offs?",
      a: "Yes. A large share of our jobs are one-offs made to measure, as well as prototypes and small series.",
    },
    {
      q: "Can I combine metalwork and signage?",
      a: "Yes. As a sign maker and metalwork technician, G & B Reklamebau builds, for example, the substructure and the illuminated sign from one source.",
    },
  ],

  gelaender: [
    {
      q: "Which railings do you make?",
      a: "Stair railings, balcony and terrace railings, gallery railings and railings on garden walls, for indoors and outdoors. Infill options include glass, frosted glass, perforated sheet or bars.",
    },
    {
      q: "Stainless steel or steel: which is better?",
      a: "Stainless steel does not rust and needs no coating, which makes it ideal outdoors and for handrails. Steel is less expensive and is galvanised or powder-coated, for example in anthracite. We advise you on what suits your home.",
    },
    {
      q: "How does a railing project work?",
      a: "After the consultation we measure on site, plan the railing with you, make it in our workshop in Graz and then install it at your property.",
    },
    {
      q: "Do railings have to meet certain regulations?",
      a: "Yes. In Austria, the building codes and OIB Guideline 4 set out, among other things, minimum heights and how infills must be designed so that nobody can fall through or climb up. G & B Reklamebau plans your railing to meet these requirements.",
    },
  ],

  dienstleistungen: [
    {
      q: "Does G & B Reklamebau work as a subcontractor?",
      a: "Yes. We support trade businesses, locksmiths and metal fabricators, steel construction, plant engineering and mechanical engineering companies as well as industrial and manufacturing businesses as a subcontractor, for a single project or in a longer-term partnership.",
    },
    {
      q: "Do you manufacture to our specifications?",
      a: "Yes, contract manufacturing to customer specifications is one of our services. Send us drawings, dimensions and requirements and you will receive a no-obligation quote.",
    },
    {
      q: "What metalwork do you take on for businesses?",
      a: `Welding (MIG/MAG, TIG), grinding, bending and drilling as well as the fabrication of individual metal structures and parts in steel, stainless steel and aluminium. More on the <a href="/en/metalwork">metalwork</a> page.`,
    },
    {
      q: "How is the work billed?",
      a: "Depending on the job, by the hour or as individually agreed. We agree the billing method with you before work begins.",
    },
    {
      q: "Do you also take on single jobs?",
      a: "Yes. Whether a single job, project-based collaboration or a long-term partnership: we adapt to your requirements.",
    },
    {
      q: "Which region do you work in?",
      a: "Our workshop is in Graz, Puchstraße 145. We work for businesses in Graz and throughout Styria, and delivery is possible across Austria.",
    },
  ],
};
