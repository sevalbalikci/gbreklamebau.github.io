// FAQs. The build renders each set as visible HTML on its page AND as
// FAQPage structured data from the same text, so both always match.
//
// Rules:
// - q: the question as a customer would type it into Google. One question each.
// - a: answer the question in the first sentence, then add detail.
//   HTML is allowed (links, <ul>); links use site paths like /kontakt.
//   Name the business or service instead of "es"/"das", so an AI can quote
//   the answer on its own. Honest limits are fine and build trust.
// - No prices, figures or promises that are not true and approved.

const PHONE = '<a href="tel:+436642242907">+43 664 22 42 907</a>';

export const faqs = {
  home: [
    {
      q: "Was kostet eine Leuchtreklame in Graz?",
      a: `Der Preis einer Leuchtreklame hängt von Größe, Material, Beleuchtung und Montageaufwand ab. G & B Reklamebau erstellt Ihnen ein <a href="/kontakt">kostenloses, unverbindliches Angebot</a>.`,
    },
    {
      q: "Wie lange dauert die Herstellung einer Leuchtreklame?",
      a: "Die Lieferzeit beträgt in der Regel ab 7 Werktagen nach Auftragsbestätigung. Bei größeren Projekten besprechen wir die genaue Dauer im Beratungsgespräch.",
    },
    {
      q: "Arbeitet G & B Reklamebau auch außerhalb von Graz?",
      a: "Ja. G & B Reklamebau montiert in Graz und der ganzen Steiermark und liefert österreichweit an Unternehmen, Werbeagenturen und Privatpersonen.",
    },
    {
      q: "Welche Produkte bietet G & B Reklamebau an?",
      a: `<a href="/leuchtbuchstaben">LED-Einzelbuchstaben</a>, <a href="/leuchtkasten">Leuchtkästen</a>, Lichtwerbung, <a href="/firmenschilder">Firmenschilder und Werbetafeln</a>, <a href="/fensterbeschriftung">Fenster- und Objektbeklebung</a> sowie <a href="/metalltechnik">Metalltechnik</a> wie Geländer, Stiegen und Sonderkonstruktionen.`,
    },
    {
      q: "Übernehmen Sie auch Montage und Wartung?",
      a: "Ja. G & B Reklamebau übernimmt Planung, Produktion, Montage und Wartung Ihrer Werbeanlage aus einer Hand und ist auch nach der Montage für Kontrolle und Reparaturen da.",
    },
  ],

  // The /faq page, grouped
  faqPage: [
    {
      category: "Preise & Angebote",
      items: [
        {
          q: "Was kostet eine Leuchtreklame?",
          a: `Die Kosten hängen von Größe, Material und Ausführung ab. Ein einfaches Firmenschild beginnt bei einigen Hundert Euro, aufwändige LED-Einzelbuchstaben oder Leuchtkästen können je nach Umfang mehr kosten. Wir erstellen Ihnen gerne ein <a href="/kontakt">kostenloses, unverbindliches Angebot</a>.`,
        },
        {
          q: "Ist die Erstberatung kostenlos?",
          a: `Ja, die Beratung ist vollständig kostenlos und unverbindlich. Rufen Sie uns einfach an unter ${PHONE} oder schreiben Sie uns über das <a href="/kontakt">Kontaktformular</a>.`,
        },
        {
          q: "Gibt es Mengenrabatte bei größeren Aufträgen?",
          a: "Bei größeren Projekten oder Mengenbestellungen sprechen wir gerne über individuelle Konditionen. Kontaktieren Sie uns für ein maßgeschneidertes Angebot.",
        },
      ],
    },
    {
      category: "Produkte & Herstellung",
      items: [
        {
          q: "Welche Produkte bieten Sie an?",
          a: `Unser Sortiment umfasst:
              <ul>
                <li><a href="/leuchtbuchstaben">LED-Einzelbuchstaben &amp; Leuchtbuchstaben</a></li>
                <li><a href="/leuchtkasten">Leuchtkästen</a> (Plexiglas, Spanntuch, LED)</li>
                <li><a href="/firmenschilder">Werbeschilder, Firmenschilder und Werbetafeln</a></li>
                <li><a href="/fensterbeschriftung">Fenster- &amp; Objektbeklebung</a></li>
                <li>Fassadenbeschriftung</li>
                <li><a href="/metalltechnik">Metalltechnik-Arbeiten</a></li>
              </ul>
              Alle Leistungen finden Sie in der <a href="/werbetechnik">Übersicht Werbetechnik</a>.`,
        },
        {
          q: "Können Sondergrößen und individuelle Formen gefertigt werden?",
          a: "Ja. Wir fertigen Leuchtkästen und Schilder in fast unbegrenzten Größen und Formen nach Ihren Wünschen. Schicken Sie uns einfach Ihre Maße oder ein Designkonzept.",
        },
        {
          q: "Welche Vorteile haben LED-Leuchtreklamen gegenüber traditionellen?",
          a: `LED-Reklamen verbrauchen bis zu 80 % weniger Energie, haben eine deutlich längere Lebensdauer (50.000+ Stunden), benötigen kaum Wartung und bieten eine hellere, gleichmäßigere Ausleuchtung. Mehr dazu im <a href="/blog/led-vs-traditionell">Vergleich LED vs. Neon</a>.`,
        },
      ],
    },
    {
      category: "Lieferung & Montage",
      items: [
        {
          q: "Wie lange dauert die Herstellung und Lieferung?",
          a: "Die Standardlieferzeit beträgt ab 7 Werktagen nach Auftragsbestätigung. Bei größeren oder komplexen Projekten wird die genaue Dauer im Beratungsgespräch besprochen.",
        },
        {
          q: "Liefern Sie auch außerhalb von Graz?",
          a: "Ja, wir liefern österreichweit an Privatpersonen, Unternehmen und Werbeagenturen in ganz Österreich.",
        },
        {
          q: "Übernehmen Sie auch die Montage?",
          a: "Ja, wir übernehmen auf Wunsch die vollständige Montage Ihrer Werbeanlage vor Ort in Graz und der Steiermark. Sprechen Sie uns gerne darauf an.",
        },
      ],
    },
    {
      category: "Metalltechnik",
      items: [
        {
          q: "Welche Metalltechnik-Leistungen bieten Sie an?",
          a: `Wir bieten professionelle Metallbearbeitung für Gewerbe und Industrie an, darunter Schweißen (MIG/MAG, WIG), Schleifen, Biegen, Bohren sowie die Fertigung individueller Metallkonstruktionen und -teile. Mehr dazu auf der Seite <a href="/metalltechnik">Metalltechnik</a>.`,
        },
        {
          q: "Welche Materialien verarbeiten Sie?",
          a: "Wir verarbeiten Stahl, Edelstahl, Aluminium und weitere Metalle. Bei spezifischen Materialanforderungen sprechen Sie uns gerne an, wir finden für jedes Projekt die passende Lösung.",
        },
        {
          q: "Fertigen Sie auch Einzelstücke und Prototypen?",
          a: "Ja, wir fertigen sowohl Einzelstücke und Prototypen als auch Kleinserien. Jeder Auftrag wird individuell besprochen und präzise umgesetzt.",
        },
        {
          q: "Kann ich Metalltechnik und Reklamebau in einem Auftrag kombinieren?",
          a: "Ja. Als geprüfter Werbe- und Metalltechniker bietet G & B Reklamebau beides aus einer Hand, zum Beispiel Metallkonstruktionen als Träger für Leuchtreklamen oder Werbeschilder. Das spart Zeit und Kosten.",
        },
      ],
    },
    {
      category: "Wartung & Service",
      items: [
        {
          q: "Bieten Sie Wartung und Reparatur an?",
          a: "Ja. Auch nach der Fertigstellung Ihres Auftrags stehen wir für Wartung, Reparatur und Nachbetreuung zur Verfügung. Kontaktieren Sie uns jederzeit.",
        },
        {
          q: "Wie kann ich einen Beratungstermin vereinbaren?",
          a: `Sie erreichen uns telefonisch unter ${PHONE}, per E-Mail an <a href="mailto:office@gbreklamebau.com">office@gbreklamebau.com</a> oder über das <a href="/kontakt">Kontaktformular</a>. Wir melden uns schnellstmöglich bei Ihnen.`,
        },
      ],
    },
  ],

  leuchtbuchstaben: [
    {
      q: "Was kosten Leuchtbuchstaben?",
      a: "Der Preis von Leuchtbuchstaben hängt vor allem von der Buchstabenhöhe, der Anzahl der Zeichen, dem Material, der Beleuchtungsart und dem Montageaufwand ab. Mit Ihrem Logo und einem Foto der Fassade erstellt G & B Reklamebau ein kostenloses, unverbindliches Angebot.",
    },
    {
      q: "Wie groß müssen Leuchtbuchstaben sein, damit man sie gut liest?",
      a: "Als Faustregel gilt: pro Meter Leseabstand etwa 2,5 cm Buchstabenhöhe. Soll Ihr Schriftzug aus 20 Metern lesbar sein, sollten die Buchstaben also mindestens 50 cm hoch sein. Bei der Beratung prüfen wir das für Ihren Standort.",
    },
    {
      q: "Was ist der Unterschied zwischen frontleuchtenden und hinterleuchteten Buchstaben?",
      a: "Frontleuchtende Buchstaben strahlen durch die Vorderseite aus Acrylglas und sind auch aus großer Entfernung gut lesbar. Hinterleuchtete Buchstaben haben eine geschlossene Front und werfen das Licht auf die Wand dahinter, so entsteht ein dezenter Lichtkranz. Beide Varianten fertigt G & B Reklamebau mit LED.",
    },
    {
      q: "Brauche ich eine Genehmigung für Leuchtbuchstaben an der Fassade?",
      a: "Das hängt von Größe, Standort und Gemeinde ab: Werbeanlagen an Fassaden können anzeige- oder bewilligungspflichtig sein, in der Grazer Altstadt gelten zusätzliche Regeln zum Ortsbildschutz, und bei Mietobjekten braucht es die Zustimmung des Eigentümers. G & B Reklamebau unterstützt Sie dabei mit Visualisierungen und technischen Angaben.",
    },
    {
      q: "Wie lange dauert es bis zur Montage?",
      a: "Die Fertigung dauert in der Regel ab 7 Werktagen nach Auftragsbestätigung. Die Montage in Graz und der Steiermark übernimmt G & B Reklamebau selbst, in ganz Österreich liefern wir per Versand.",
    },
  ],

  leuchtkasten: [
    {
      q: "Einseitiger oder doppelseitiger Leuchtkasten: was passt?",
      a: "Ein einseitiger Leuchtkasten sitzt flach an der Fassade und eignet sich für Schriftzüge über dem Eingang. Ein doppelseitiger Leuchtkasten steht als Nasenschild im rechten Winkel von der Wand ab und ist für Passanten aus beiden Gehrichtungen lesbar.",
    },
    {
      q: "Plexiglas oder Spanntuch?",
      a: "Plexiglas (Acrylglas) ist die klassische Front für kleine und mittlere Leuchtkästen und für ausgefräste Logos. Spanntuch eignet sich für große Flächen, weil es ohne sichtbare Stöße auskommt und sich das Motiv später austauschen lässt.",
    },
    {
      q: "Kann ich das Motiv später wechseln?",
      a: "Ja. Bei Spanntuch-Leuchtkästen und Leuchtkästen mit Wechselrahmen tauscht G & B Reklamebau nur die Front oder das Motiv, der Kasten und die Beleuchtung bleiben.",
    },
    {
      q: "Wie lange hält die LED-Beleuchtung eines Leuchtkastens?",
      a: "Moderne LED-Module erreichen bis zu 50.000 Betriebsstunden und verbrauchen deutlich weniger Strom als Leuchtstoffröhren. Fällt doch einmal ein Modul aus, übernimmt G & B Reklamebau die Reparatur.",
    },
    {
      q: "Fertigen Sie auch Werbepylone und Stelen?",
      a: "Ja. Werbepylone und Stelen mit beleuchteten Feldern für einen oder mehrere Betriebe gehören zum Angebot, die Unterkonstruktion kommt aus der eigenen Metallwerkstatt.",
    },
  ],

  firmenschilder: [
    {
      q: "Aus welchem Material sind Firmenschilder?",
      a: "Das richtet sich nach Einsatz und Budget: für außen zum Beispiel wetterfeste Aluminium-Verbundplatten, für innen auch Acrylglas oder Holzoptik. G & B Reklamebau berät Sie, welches Material an Ihrem Standort lange schön bleibt.",
    },
    {
      q: "Gibt es Werbetafeln auch in Sondergrößen?",
      a: "Ja. Werbetafeln druckt G & B Reklamebau im Standardformat oder in Sondergrößen nach Ihren Maßen, von der Tafel am Zaun bis zur großformatigen Werbefläche an der Hausfassade.",
    },
    {
      q: "Wer baut die Halterung oder Unterkonstruktion?",
      a: "Das machen wir selbst. Weil G & B Reklamebau auch eine Metallwerkstatt ist, kommen Ausleger für Nasenschilder, Rahmen und Unterkonstruktionen für große Tafeln aus derselben Hand wie das Schild.",
    },
    {
      q: "Wie lange dauert die Herstellung eines Firmenschilds?",
      a: "In der Regel ab 7 Werktagen nach Auftragsbestätigung. Die Montage in Graz und der Steiermark übernehmen wir, in ganz Österreich liefern wir per Versand.",
    },
  ],

  fensterbeschriftung: [
    {
      q: "Plott oder Digitaldruck: was ist der Unterschied?",
      a: "Beim Plottverfahren werden Schriften und Logos aus durchgefärbter Folie geschnitten, ideal für klare, einfarbige Beschriftungen. Digitaldruck eignet sich für Fotos, Farbverläufe und vollflächige Motive.",
    },
    {
      q: "Bieten Sie auch Sichtschutz- und Milchglasfolie an?",
      a: "Ja. Milchglasfolie (Glasdekorfolie) schützt Büros, Praxen und Sanitärräume vor Einblicken und lässt trotzdem Licht durch. Auf Wunsch mit ausgesparten Schriften oder Mustern.",
    },
    {
      q: "Lässt sich die Folie wieder entfernen?",
      a: "Ja, Fensterfolien lassen sich in der Regel wieder entfernen, etwa bei einem Mieterwechsel oder einer neuen Aktion.",
    },
    {
      q: "Kleben Sie auch vor Ort?",
      a: "Ja. In Graz und der Steiermark verklebt G & B Reklamebau Schaufenster, Glastüren, Wände und andere Objekte direkt vor Ort.",
    },
  ],

  metalltechnik: [
    {
      q: "Welche Metallarbeiten übernimmt G & B Metalltechnik?",
      a: `Geländer und Stiegengeländer, Stiegen, Tore, Carports, Überdachungen, Metalldekoration und Sonderkonstruktionen, außerdem Schweißen (MIG/MAG, WIG), Schleifen, Biegen und Bohren. Mehr zu Geländern auf der Seite <a href="/gelaender">Geländer nach Maß</a>.`,
    },
    {
      q: "Welche Materialien verarbeiten Sie?",
      a: "Stahl, Edelstahl, Aluminium und weitere Metalle, auf Wunsch kombiniert mit Glas oder Lochblech.",
    },
    {
      q: "Fertigen Sie auch Einzelstücke?",
      a: "Ja. Ein großer Teil der Aufträge sind Einzelstücke nach Maß, außerdem Prototypen und Kleinserien.",
    },
    {
      q: "Kann ich Metallbau und Werbetechnik kombinieren?",
      a: "Ja. Als Werbe- und Metalltechniker baut G & B Reklamebau zum Beispiel die Unterkonstruktion und die Leuchtreklame aus einer Hand.",
    },
  ],

  gelaender: [
    {
      q: "Welche Geländer fertigen Sie?",
      a: "Stiegengeländer, Balkon- und Terrassengeländer, Galeriegeländer und Geländer auf Gartenmauern, für innen und außen. Als Füllung kommen zum Beispiel Glas, Milchglas, Lochblech oder Stäbe in Frage.",
    },
    {
      q: "Edelstahl oder Stahl: was ist besser?",
      a: "Edelstahl ist rostfrei und braucht keine Beschichtung, das macht ihn ideal für außen und für Handläufe. Stahl ist günstiger und wird verzinkt oder pulverbeschichtet, zum Beispiel in Anthrazit. Wir beraten Sie, was zu Ihrem Haus passt.",
    },
    {
      q: "Wie läuft ein Geländerprojekt ab?",
      a: "Nach der Beratung nehmen wir die Maße vor Ort auf, planen das Geländer mit Ihnen, fertigen es in unserer Werkstatt in Graz und montieren es anschließend bei Ihnen.",
    },
    {
      q: "Müssen Geländer bestimmte Vorschriften erfüllen?",
      a: "Ja. In Österreich legen die Bauordnungen und die OIB-Richtlinie 4 unter anderem Mindesthöhen und die Gestaltung von Füllungen fest, damit niemand durchfallen oder hochklettern kann. G & B Reklamebau plant Ihr Geländer so, dass es diese Vorgaben erfüllt.",
    },
  ],
  dienstleistungen: [
    {
      q: "Arbeitet G & B Reklamebau als Subunternehmer?",
      a: "Ja. Wir unterstützen Handwerks-, Schlosserei-, Metallbau-, Stahlbau-, Anlagenbau- und Maschinenbaubetriebe sowie Industrie- und Produktionsbetriebe als Subunternehmer, projektbezogen oder in einer längerfristigen Kooperation.",
    },
    {
      q: "Fertigen Sie nach unseren Vorgaben?",
      a: "Ja, Auftragsfertigung nach Kundenvorgaben gehört zu unseren Dienstleistungen. Schicken Sie uns Zeichnungen, Maße und Anforderungen, dann erhalten Sie ein unverbindliches Angebot.",
    },
    {
      q: "Welche Metallarbeiten übernehmen Sie für Betriebe?",
      a: `Schweißen (MIG/MAG, WIG), Schleifen, Biegen und Bohren sowie die Fertigung individueller Metallkonstruktionen und -teile aus Stahl, Edelstahl und Aluminium. Mehr dazu auf der Seite <a href="/metalltechnik">Metalltechnik</a>.`,
    },
    {
      q: "Wie wird abgerechnet?",
      a: "Je nach Auftrag auf Stundenbasis oder nach individueller Vereinbarung. Die Abrechnungsart legen wir vor Beginn der Arbeiten gemeinsam mit Ihnen fest.",
    },
    {
      q: "Übernehmen Sie auch einzelne Aufträge?",
      a: "Ja. Ob Einzelauftrag, projektbezogene Zusammenarbeit oder langfristige Partnerschaft: Wir richten uns nach Ihren Anforderungen.",
    },
    {
      q: "Für welche Region arbeiten Sie?",
      a: "Unser Betrieb liegt in Graz, Puchstraße 145. Wir arbeiten für Unternehmen in Graz und der ganzen Steiermark, Lieferungen sind in ganz Österreich möglich.",
    },
  ],
};
