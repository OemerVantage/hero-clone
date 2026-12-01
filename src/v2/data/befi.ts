// Content of the BeFi website (Swiss High German).
// Photos are served from /public/images.

const IMG = "/images/";

export type ServiceCategory = "reinigung" | "hauswartung";

export interface Service {
  slug: string;
  title: string;
  category: ServiceCategory;
  short: string;
  description: string;
  image?: string;
  imageAlt?: string;
  scope: string[];
}

export interface CategoryMeta {
  label: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface TitledText {
  title: string;
  text: string;
}

export interface Fact {
  value: string;
  label: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Job {
  title: string;
  workload: string;
  location: string;
  description: string;
}

export interface Photo {
  src: string;
  alt: string;
  caption: string;
}

/** Company record. Legal form, seat, address and UID as published in the commercial register. */
export const company = {
  name: "BeFi Facility Services AG",
  street: "Franz-Burckhardt-Strasse 1",
  city: "8404 Winterthur",
  phone: "052 536 69 84",
  phoneHref: "tel:+41525366984",
  email: "info@befi-fs.ch",
  emailHref: "mailto:info@befi-fs.ch",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Franz-Burckhardt-Strasse+1%2C+8404+Winterthur",
  hours: "Montag bis Freitag, 07.30 bis 17.30 Uhr",
  managingDirector: "Fisnik Dauti",
  legalForm: "Aktiengesellschaft",
  uid: "CHE-296.770.413",
  register: "Handelsregister des Kantons Zürich",
};

/** Key figures as published on befi-fs.ch. */
export const facts: Fact[] = [
  { value: "Über 15 Jahre", label: "Erfahrung in der Gebäudebetreuung" },
  { value: "Über 140", label: "Mitarbeiterinnen und Mitarbeiter" },
  { value: "1,7 Mio. m²", label: "gereinigte Fläche pro Woche" },
  { value: "24 Stunden", label: "bis zur Antwort auf Ihre Anfrage" },
];

export const categories: Record<ServiceCategory, CategoryMeta> = {
  reinigung: {
    label: "Reinigung",
    description:
      "Vom wöchentlichen Unterhalt bis zur einmaligen Spezialreinigung. Rhythmus und Umfang legen wir mit Ihnen fest und halten sie schriftlich fest.",
    image: IMG + "treppenreinigung.jpg",
    imageAlt: "Mitarbeiterin reinigt das Geländer in einem Treppenhaus",
  },
  hauswartung: {
    label: "Hauswartung, Technik und Garten",
    description:
      "Wir schauen regelmässig zu Ihrer Liegenschaft: Kontrollgänge, Unterhalt der Haustechnik, Umgebungspflege und Winterdienst.",
    image: IMG + "hauswartung-technik.jpg",
    imageAlt: "Hauswart erfasst Zählerstände im Technikraum auf dem Tablet",
  },
};

export const services: Service[] = [
  {
    slug: "gewerbereinigung",
    title: "Gewerbereinigung",
    category: "reinigung",
    short: "Büros, Praxen, Verkaufs- und Industrieflächen.",
    description:
      "Wir reinigen Ihre Geschäftsräume nach einem festen Plan und auf Wunsch ausserhalb Ihrer Betriebszeiten. In Produktions- und Lagerhallen arbeiten wir mit Scheuersaugmaschinen und Einscheibenmaschinen.",
    image: IMG + "gewerbe-reinigung.jpg",
    imageAlt: "Zwei Mitarbeiter reinigen den Boden einer Industriehalle mit Einscheibenmaschine und Sauger",
    scope: [
      "Büro- und Arbeitsplatzreinigung",
      "Sanitäranlagen und Küchen",
      "Böden und Oberflächen",
      "Empfang und Sitzungszimmer",
      "Abfallentsorgung und Recycling",
      "Reinigungsplan nach Ihrem Bedarf",
    ],
  },
  {
    slug: "treppenhausreinigung",
    title: "Treppenhausreinigung",
    category: "reinigung",
    short: "Allgemeine Bereiche in Wohnliegenschaften, im festen Rhythmus.",
    description:
      "Treppen, Lift, Eingang und Briefkastenanlage reinigen wir im vereinbarten Rhythmus. Die Verwaltung hat für alle Liegenschaften dieselbe Ansprechperson.",
    image: IMG + "treppenreinigung.jpg",
    imageAlt: "Mitarbeiterin reinigt das Geländer in einem Treppenhaus",
    scope: [
      "Treppenstufen und Podeste feucht reinigen",
      "Geländer und Handläufe",
      "Lift innen, inklusive Bedientasten",
      "Eingangsbereich und Briefkastenanlage",
      "Spinnweben und Staub entfernen",
      "Fenster und Glasflächen im Treppenhaus",
    ],
  },
  {
    slug: "fensterreinigung",
    title: "Fensterreinigung",
    category: "reinigung",
    short: "Scheiben, Rahmen und Storen, innen und aussen.",
    description:
      "Wir reinigen Scheiben, Rahmen und Fensterbänke innen und aussen. Für höher gelegene Fenster arbeiten wir mit Teleskopstangen und Osmosewasser oder mit der Hebebühne.",
    image: IMG + "fenster-innen.jpg",
    imageAlt: "Mitarbeiterin reinigt ein Wohnungsfenster von innen",
    scope: [
      "Glasflächen innen und aussen",
      "Fensterrahmen und Fensterbänke",
      "Storen, Lamellen und Rollläden",
      "Hochreinigung bis 14 m mit Teleskopstange",
      "Reinigung mit Osmosewasser",
      "Glasdächer und Wintergärten",
    ],
  },
  {
    slug: "glasreinigung",
    title: "Glasreinigung",
    category: "reinigung",
    short: "Schaufenster, Glasdächer und Glasfassaden.",
    description:
      "Schaufenster, Glasdächer, Wintergärten und Trennwände: Wir reinigen Glasflächen jeder Grösse, auch an schwer zugänglichen Stellen.",
    image: IMG + "fenster-reinigung.jpg",
    imageAlt: "Mitarbeiter reinigt eine grosse Fensterfront von der Hebebühne aus",
    scope: [
      "Schaufenster innen und aussen",
      "Glasdächer und Lichtbänder",
      "Wintergärten und Glasfassaden",
      "Spiegel und Glastüren",
      "Glasgeländer und Trennwände",
      "Reinigung mit Osmosewasser",
    ],
  },
  {
    slug: "fassadenreinigung",
    title: "Fassadenreinigung",
    category: "reinigung",
    short: "Putz, Klinker, Metall und Glas materialschonend reinigen.",
    description:
      "Algen, Moos und Schmutz setzen jeder Fassade zu. Wir reinigen Putz, Klinker, Metall und Glas mit dem Verfahren, das zum Material passt, und imprägnieren auf Wunsch.",
    image: IMG + "fassade-hgc.jpg",
    imageAlt: "Mitarbeiter reinigt die Fassade eines Gewerbebaus mit der Teleskopstange, daneben der BeFi-Lieferwagen",
    scope: [
      "Algen und Moos entfernen",
      "Hoch- und Niederdruckreinigung",
      "Glas- und Metallfassaden",
      "Behandlung gegen Wiederbefall (optional)",
      "Imprägnierung",
      "Arbeiten mit Hebebühne oder Gerüst",
    ],
  },
  {
    slug: "dachrinnenreinigung",
    title: "Dachrinnenreinigung",
    category: "reinigung",
    short: "Mit dem SkyVac vom Boden aus, ohne Gerüst.",
    description:
      "Verstopfte Dachrinnen führen zu Wasserschäden. Mit dem SkyVac saugen wir Rinnen und Fallrohre vom Boden aus frei. Eine Kamera am Saugrohr zeigt, ob alles sauber ist. Die Aufnahmen erhalten Sie als Nachweis.",
    image: IMG + "dachrinne-skyvac.jpg",
    imageAlt: "Saugrohr des SkyVac in einer Dachrinne voller Laub",
    scope: [
      "Reinigung mit dem SkyVac-Sauger",
      "Arbeitshöhe bis 14 m vom Boden aus",
      "Kamerakontrolle während der Arbeit",
      "Videodokumentation als Nachweis",
      "Laub, Moos und Schlamm entfernen",
      "Fallrohre prüfen",
    ],
  },
  {
    slug: "baureinigung",
    title: "Baureinigung",
    category: "reinigung",
    short: "Grob-, Fein- und Endreinigung nach Bau und Umbau.",
    description:
      "Nach Bauarbeiten und Renovationen entfernen wir Staub, Mörtelreste und Kleberückstände, damit das Objekt bezugsbereit übergeben werden kann.",
    scope: [
      "Grobreinigung nach Bauabschluss",
      "Mörtel-, Putz- und Kleberückstände entfernen",
      "Endreinigung aller Oberflächen und Böden",
      "Glasreinigung, Schutzfolien entfernen",
      "Sanitär und Küche bezugsbereit",
      "Schlussreinigung vor der Abnahme",
    ],
  },
  {
    slug: "umzugsreinigung",
    title: "Umzugsreinigung",
    category: "reinigung",
    short: "Endreinigung mit Abnahmegarantie.",
    description:
      "Wir übernehmen die Endreinigung Ihrer Wohnung gemäss Übergabeprotokoll. Beanstandet die Verwaltung bei der Abnahme etwas, reinigen wir nach.",
    image: IMG + "kueche-reinigung.jpg",
    imageAlt: "Mitarbeiterin reinigt den Backofen einer Küche",
    scope: [
      "Ganze Wohnung gemäss Übergabeprotokoll",
      "Küche mit Backofen, Steamer und Kühlschrank",
      "Bad, inklusive Entkalken und Fugen",
      "Fenster, Storen und Fensterbänke",
      "Böden, Türen und Sockelleisten",
      "Abnahmegarantie",
    ],
  },
  {
    slug: "spezialreinigung",
    title: "Spezialreinigung",
    category: "reinigung",
    short: "Wenn die normale Reinigung nicht reicht.",
    description:
      "Wasser- und Brandschäden, Graffiti, stark verschmutzte Teppiche oder Räume, die desinfiziert werden müssen: Für solche Aufträge bringen wir die passenden Maschinen und Mittel mit.",
    image: IMG + "spezialreinigung-wc.jpg",
    imageAlt: "Zwei Mitarbeitende reinigen eine Sanitäranlage, im Vordergrund eine Einscheibenmaschine",
    scope: [
      "Reinigung nach Brand- und Russschäden",
      "Trocknung und Reinigung nach Wasserschäden",
      "Graffiti entfernen",
      "Tiefenreinigung von Teppichen und Polstern",
      "Desinfektion",
      "Geruchsneutralisation",
    ],
  },
  {
    slug: "homeservice",
    title: "Homeservice",
    category: "reinigung",
    short: "Regelmässige Reinigung im Privathaushalt.",
    description:
      "Für Privathaushalte kommt jede Woche dieselbe Person zu Ihnen. Sie bestimmen, was gemacht wird, auf Wunsch auch Wäsche und Bügeln.",
    image: IMG + "fenster-innen.jpg",
    imageAlt: "Mitarbeiterin reinigt ein Wohnungsfenster von innen",
    scope: [
      "Reinigung im vereinbarten Rhythmus",
      "Küche, Bad und Wohnräume",
      "Waschen und Bügeln (optional)",
      "Fensterreinigung auf Wunsch",
      "Sorgfältige Schlüsselverwaltung",
      "Dieselbe Bezugsperson",
    ],
  },
  {
    slug: "gebaeudeunterhalt",
    title: "Gebäudeunterhalt",
    category: "hauswartung",
    short: "Kontrollgänge, Kleinreparaturen und Mängelmeldungen.",
    description:
      "Unsere Hauswarte machen regelmässige Kontrollgänge, erledigen Kleinreparaturen und melden Mängel, bevor daraus Schäden werden. Für Mieter und Eigentümer sind sie die Ansprechperson vor Ort.",
    image: IMG + "hauswartung-technik.jpg",
    imageAlt: "Hauswart erfasst Zählerstände im Technikraum auf dem Tablet",
    scope: [
      "Regelmässige Kontrollgänge",
      "Kleinreparaturen",
      "Mängel erfassen und nachverfolgen",
      "Hausordnung durchsetzen",
      "Material- und Lagerverwaltung",
      "Ansprechperson für Mieter und Eigentümer",
    ],
  },
  {
    slug: "technischer-dienst",
    title: "Technischer Dienst",
    category: "hauswartung",
    short: "Unterhalt von Heizung, Lüftung und Sanitär.",
    description:
      "Wir kontrollieren und warten die technischen Anlagen Ihrer Liegenschaft, koordinieren Fachfirmen und dokumentieren jede Arbeit.",
    image: IMG + "hauswartung-heizung.jpg",
    imageAlt: "Hauswart kontrolliert die Heizungsanlage im Keller",
    scope: [
      "Wartung von Heizungs- und Lüftungsanlagen",
      "Kontrolle der Sanitärinstallationen",
      "Koordination und Begleitung von Fachfirmen",
      "Dokumentation aller Wartungsarbeiten",
      "Pikett bei Störungen",
    ],
  },
  {
    slug: "gartenunterhalt",
    title: "Gartenunterhalt",
    category: "hauswartung",
    short: "Rasen, Hecken, Bäume und Rabatten durchs ganze Jahr.",
    description:
      "Rasen mähen, Hecken schneiden, Bäume pflegen, Rabatten bepflanzen, im Herbst das Laub entfernen: Wir halten die Umgebung Ihrer Liegenschaft das ganze Jahr in Ordnung.",
    image: IMG + "garten-heckenschnitt.jpg",
    imageAlt: "Mitarbeiter schneidet eine Hecke vor einem Wohnhaus",
    scope: [
      "Rasen mähen und vertikutieren",
      "Heckenschnitt",
      "Baumpflege und Rückschnitt",
      "Beete und Rabatten bepflanzen",
      "Laub entfernen und entsorgen",
      "Wässern und Düngen nach Bedarf",
    ],
  },
  {
    slug: "winterdienst",
    title: "Winterdienst",
    category: "hauswartung",
    short: "Schneeräumung und Glatteisbekämpfung im Pikett.",
    description:
      "Bei Schnee und Glatteis räumen und streuen wir Eingänge, Wege, Zufahrten und Parkplätze, auch nachts und an Feiertagen. Jeder Einsatz wird rapportiert.",
    scope: [
      "Eingänge und Gehwege räumen",
      "Parkplätze und Zufahrten räumen",
      "Salz und Splitt streuen",
      "Pikett auch nachts und an Feiertagen",
      "Rapport pro Einsatz",
      "Saisonvertrag mit fixen Konditionen",
    ],
  },
];

export const getServiceBySlug = (slug: string | undefined): Service | undefined =>
  services.find((s) => s.slug === slug);

export const getServicesByCategory = (category: ServiceCategory): Service[] =>
  services.filter((s) => s.category === category);

/** Home: the three areas with direct links to the most requested services. */
export const areas: {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  links: { label: string; to: string }[];
  all: { label: string; to: string };
}[] = [
  {
    title: "Reinigung",
    text: "Unterhalts-, Fenster-, Bau- und Spezialreinigung für Wohnhäuser, Büros, Praxen und Industriebetriebe.",
    image: IMG + "treppenreinigung.jpg",
    imageAlt: "Mitarbeiterin reinigt das Geländer in einem Treppenhaus",
    links: [
      { label: "Gewerbereinigung", to: "/dienstleistungen/gewerbereinigung" },
      { label: "Treppenhausreinigung", to: "/dienstleistungen/treppenhausreinigung" },
      { label: "Fensterreinigung", to: "/dienstleistungen/fensterreinigung" },
    ],
    all: { label: "Alle Reinigungsleistungen", to: "/dienstleistungen#reinigung" },
  },
  {
    title: "Hauswartung und Technik",
    text: "Kontrollgänge, Kleinreparaturen und Unterhalt der Haustechnik. Wir sind vor Ort, wenn die Verwaltung es nicht sein kann.",
    image: IMG + "hauswartung-technik.jpg",
    imageAlt: "Hauswart erfasst Zählerstände im Technikraum auf dem Tablet",
    links: [
      { label: "Gebäudeunterhalt", to: "/dienstleistungen/gebaeudeunterhalt" },
      { label: "Technischer Dienst", to: "/dienstleistungen/technischer-dienst" },
      { label: "Dachrinnenreinigung", to: "/dienstleistungen/dachrinnenreinigung" },
    ],
    all: { label: "Alle Hauswartungsleistungen", to: "/dienstleistungen#hauswartung" },
  },
  {
    title: "Umgebung und Winterdienst",
    text: "Rasen, Hecken, Bäume und Rabatten im Sommer, Schneeräumung und Streudienst im Winter.",
    image: IMG + "garten-rasenmaehen.jpg",
    imageAlt: "Mitarbeiter mäht mit dem Aufsitzmäher den Rasen vor einem Gewerbebau",
    links: [
      { label: "Gartenunterhalt", to: "/dienstleistungen/gartenunterhalt" },
      { label: "Winterdienst", to: "/dienstleistungen/winterdienst" },
      { label: "Fassadenreinigung", to: "/dienstleistungen/fassadenreinigung" },
    ],
    all: { label: "Offerte anfragen", to: "/kontakt" },
  },
];

export const promises: TitledText[] = [
  {
    title: "Eine Ansprechperson",
    text: "Reinigung, Hauswartung und Garten laufen über denselben Kontakt. Sie haben einen Vertrag und eine Rechnung.",
  },
  {
    title: "Kurze Wege",
    text: "Unser Sitz ist in Winterthur. Wenn etwas nicht stimmt, sind wir rasch bei Ihnen vor Ort.",
  },
  {
    title: "Kontrollierte Arbeit",
    text: "Jeder Einsatz wird dokumentiert. Unsere Teamleiterinnen und Teamleiter kontrollieren regelmässig vor Ort.",
  },
  {
    title: "Verbindliche Offerten",
    text: "Sie erhalten eine schriftliche Offerte mit klarem Leistungsbeschrieb. Was offeriert ist, gilt.",
  },
];

export const steps: TitledText[] = [
  { title: "Anfrage", text: "Sie rufen an oder schreiben uns. Wir melden uns innert 24 Stunden bei Ihnen." },
  {
    title: "Besichtigung",
    text: "Wir schauen uns die Liegenschaft an und klären mit Ihnen Umfang und Rhythmus der Arbeiten.",
  },
  { title: "Offerte", text: "Sie erhalten eine schriftliche Offerte mit Leistungsbeschrieb und Preis." },
  {
    title: "Start und Betreuung",
    text: "Ein festes Team übernimmt. Ihre Ansprechperson bleibt dieselbe, die Qualität kontrollieren wir laufend.",
  },
];

export const faqs: Faq[] = [
  {
    question: "Welche Reinigungsarbeiten übernimmt BeFi?",
    answer:
      "Unterhalts-, Fenster-, Glas-, Fassaden-, Bau-, Umzugs- und Spezialreinigung sowie die Dachrinnenreinigung mit dem SkyVac. Wir arbeiten für Wohnliegenschaften, Gewerbe- und Industriebetriebe und für Privathaushalte.",
  },
  {
    question: "In welchem Gebiet sind Sie tätig?",
    answer:
      "Unser Sitz ist in Winterthur. Wir arbeiten in der Stadt und der Region Winterthur, im Raum Zürich und auf Anfrage in der übrigen Deutschschweiz.",
  },
  {
    question: "Kann ich Leistungen kombinieren?",
    answer:
      "Ja. Viele Kunden beziehen Reinigung, Hauswartung und Gartenunterhalt gemeinsam, andere nur eine einzelne Leistung. Die Offerte richtet sich nach Ihrem Bedarf.",
  },
  {
    question: "Wie schnell können Sie starten?",
    answer:
      "Nach der Besichtigung erhalten Sie die Offerte in der Regel innert weniger Tage. Für dringende Einsätze finden wir meist kurzfristig eine Lösung. Rufen Sie uns an.",
  },
];

/** From „Über uns" on befi-fs.ch, shortened. */
export const principles: TitledText[] = [
  {
    title: "Kundennähe",
    text: "Wir kennen den lokalen Markt und die Liegenschaften, die wir betreuen. Darum können wir auf einzelne Objekte eingehen, statt ein Standardpaket zu liefern.",
  },
  {
    title: "Ausbildung",
    text: "Unsere Mitarbeitenden sind für ihre Arbeit ausgebildet und werden regelmässig geschult.",
  },
  {
    title: "Transparenz",
    text: "Vertrauen entsteht, wenn alles offen auf dem Tisch liegt: was wir tun, wann wir es tun und was es kostet.",
  },
  {
    title: "Umwelt",
    text: "Bei Reinigungsmitteln gilt für uns: so wenig wie möglich, so viel wie nötig. Dazu gehören die richtige Auswahl der Mittel und die fachgerechte Entsorgung.",
  },
];

export const organisation: TitledText[] = [
  { title: "Geschäftsführung", text: "Fisnik Dauti" },
  { title: "Backoffice", text: "Offerten, Verträge, Disposition und Rechnungen" },
  { title: "Teamleitung", text: "Einsatzleitung und Qualitätskontrolle für Reinigung und Hauswartung" },
  { title: "Aussendienst", text: "Reinigungsteams, Hauswarte und Gärtner" },
];

export const clientTypes: TitledText[] = [
  {
    title: "Immobilienverwaltungen",
    text: "Wohn- und Geschäftsliegenschaften, einzeln oder als ganzes Portfolio. Wir rapportieren so, wie Ihre Bewirtschaftung es braucht.",
  },
  {
    title: "Gewerbe und Industrie",
    text: "Büros, Praxen, Verkaufsflächen, Werkstätten und Produktionshallen. Wir richten uns nach Ihren Betriebszeiten.",
  },
  {
    title: "Privatpersonen",
    text: "Einfamilienhäuser, Stockwerkeigentum und Haushalte: von der Umzugsreinigung bis zum regelmässigen Homeservice.",
  },
];

export const gallery: Photo[] = [
  {
    src: IMG + "fassade-hgc.jpg",
    alt: "Mitarbeiter reinigt die Fassade eines Gewerbebaus mit der Teleskopstange, daneben der BeFi-Lieferwagen",
    caption: "Fassadenreinigung an einem Gewerbebau",
  },
  {
    src: IMG + "gewerbe-reinigung.jpg",
    alt: "Zwei Mitarbeiter reinigen den Boden einer Industriehalle mit Einscheibenmaschine und Sauger",
    caption: "Bodenreinigung in einer Industriehalle",
  },
  {
    src: IMG + "garten-rasenmaehen.jpg",
    alt: "Mitarbeiter mäht mit dem Aufsitzmäher den Rasen",
    caption: "Rasenpflege mit dem Aufsitzmäher",
  },
  {
    src: IMG + "hauswartung-heizung.jpg",
    alt: "Hauswart kontrolliert die Heizungsanlage im Keller",
    caption: "Kontrolle der Heizungsanlage",
  },
  {
    src: IMG + "treppenreinigung.jpg",
    alt: "Mitarbeiterin reinigt das Geländer in einem Treppenhaus",
    caption: "Treppenhausreinigung im Mehrfamilienhaus",
  },
  {
    src: IMG + "garten-heckenschnitt.jpg",
    alt: "Mitarbeiter schneidet eine Hecke vor einem Wohnhaus",
    caption: "Heckenschnitt in einer Wohnsiedlung",
  },
];

/** Open positions as advertised on befi-fs.ch. */
export const jobs: Job[] = [
  {
    title: "Hauswart/in",
    workload: "100 %",
    location: "Winterthur",
    description:
      "Sie betreuen unsere Liegenschaften in Winterthur: Reinigung und Unterhalt der Innen- und Aussenanlagen, Überwachung der technischen Anlagen, kleinere Reparaturen, Winterdienst und Umgebungspflege. Sie sind Ansprechperson für Mieter und koordinieren Fachfirmen. Sie bringen handwerkliches Geschick und Organisationstalent mit und arbeiten gerne selbständig.",
  },
  {
    title: "Gärtner/in",
    workload: "100 %",
    location: "Winterthur",
    description:
      "Sie pflegen Gärten, Grünanlagen und Aussenbereiche: Rasen mähen, Sträucher und Bäume schneiden, jäten, pflanzen. Erfahrung im Fahren mit Anhänger ist Voraussetzung.",
  },
  {
    title: "Reinigungsmitarbeiter/in",
    workload: "Nach Absprache",
    location: "Winterthur und Umgebung",
    description:
      "Für unsere Kunden in der Stadt Winterthur und Umgebung. Idealerweise haben Sie Erfahrung in der Gebäudereinigung und sind bei den Arbeitszeiten flexibel.",
  },
];

/** BeFi Soft: functions of the platform. */
export const softFeatures: TitledText[] = [
  {
    title: "Einsatzplanung",
    text: "Wiederkehrende Aufgaben und einmalige Aufträge sind im Kalender geplant und den Teams zugeteilt.",
  },
  {
    title: "App für die Teams",
    text: "Mitarbeitende sehen ihre Einsätze auf dem Smartphone, haken Aufgaben ab und erfassen ihre Zeit. Das funktioniert auch im Keller ohne Empfang.",
  },
  {
    title: "Qualitätskontrollen",
    text: "Teamleiter prüfen Objekte anhand fester Prüfpunkte. Das Ergebnis liegt als Bericht vor.",
  },
  {
    title: "Tickets",
    text: "Mängel und Zusatzaufträge werden als Ticket erfasst, zugeteilt und bis zum Abschluss nachverfolgt.",
  },
  {
    title: "Einblick für Verwaltungen und Eigentümer",
    text: "Sie sehen online, was in Ihren Liegenschaften geplant ist und was erledigt wurde.",
  },
];
