import { videoFaq } from "@/data/videoOptions";
import { PACKAGE_PRICES, formatFromPrice } from "@/data/pricing";

export const de = {
  header: {
    home: "Start",
    portfolio: "Portfolio",
    contact: "Kontakt",
    checkAvailability: "Verfügbarkeit prüfen",
  },
  home: {
    meta: {
      title: "Eventfotografin Hamburg",
      description: "Professionelle Eventfotografin in Hamburg für Konferenzfotografie, Messefotografie & Corporate Events. Schnelle Lieferung & konsistente Bildsprache."
    },
    hero: {
      title: "Eventfotografin Hamburg",
      subtitle: "Foto und Video für Messen, Konferenzen und Corporate Events. Basis in Hamburg, im Einsatz in ganz Deutschland und Europa.",
      points: ["Erste Bilder am selben Tag", "Social-Clip am nächsten Tag", "Foto und Video aus einer Hand"],
      ctaPrimary: "Verfügbarkeit prüfen",
      ctaSecondary: "Portfolio ansehen"
    },
    trust: {
      title: "Vertrauen von Teams bei"
    },
    useCases: {
      marketing: { title: "Marketing & Social", desc: "Bildmaterial für Website, Kampagnen, LinkedIn und Employer Branding — markenkonsistent und sofort nutzbar." },
      presse: { title: "Presse & Dokumentation", desc: "Keynotes, Panels, Publikum, Networking, Branding — vollständig, professionell, PR-tauglich." },
      intern: { title: "Interne Kommunikation", desc: "Team-Momente, Kultur, Behind-the-Scenes — ideal für Intranet, Updates, Recaps und Stakeholder-Kommunikation." }
    },
    portfolioPreview: {
      title: "Portfolio Highlights",
      desc: "Konferenzen, Messen & Corporate Events — authentisch und detailbewusst.",
      viewAll: "Gesamtes Portfolio"
    },
    services: {
      title: "Dienstleistungen",
      konferenz: { title: "Konferenzfotografie", desc: "Panels, Keynotes, Speaker-Porträts, Backstage, Publikum, Networking." },
      messe: { title: "Messefotografie", desc: "Messestand, Besucher-Interaktionen, Branding, Team, Produkt- und Detailaufnahmen." },
      corporate: { title: "Corporate Events", desc: "Awards, Executive Gatherings, interne Events, Get-togethers, Abendveranstaltungen." },
      video: { title: "Videoshooting", desc: "Dokumentarisch oder Social First als ideales Add-on für jedes Event." }
    },
    outcomes: {
      title: "Ihr Ergebnis",
      delivery: { title: "Schnelle Lieferung", desc: "Same-day Highlights; final bearbeitet i. d. R. in 2 Werktagen." },
      consistent: { title: "Konsistente Bildsprache", desc: "Fotos passend zu Marke, PR und Social — keine „Zufallstreffer“." },
      gallery: { title: "Private Online-Galerie", desc: "Einfach teilbar über eine private, optional passwortgeschützte Galerie." }
    },
    packages: {
      title: "Pakete & Add-ons",
      full: { title: "Ganztags (8h)", items: ["Ideal für Konferenzen, Messen, große Corporate Events.", "Vollständige Story: Setup → Programmpunkte → People → Closing.", "Optional: Teamporträts + zusätzliche Blöcke."] },
      half: { title: "Halbtags (4h)", items: ["Kompakte Konferenzen, Panels & Networking-Formate.", "Fokus: Key moments, Branding, Networking, Speaker + Audience."] },
      addons: { title: "Add-ons", items: ["Videoshooting", "Same-day Highlights", "Business Portraits vor Ort", "Mehrtages-Events"] },
      cta: "Angebot anfragen",
      pricesLink: "Alle Pakete und Preise",
      vatNote: "zzgl. MwSt."
    },
    testimonials: {
      title: "Kundenstimmen",
      items: [
        { img: "01.webp", content: "Liza hat ein exzellentes Auge für die richtigen Momente. Die Zusammenarbeit war entspannt und die Lieferung unheimlich schnell.", name: "Maya Wagner", role: "Partner Success | Plug and Play Tech Center Hamburg" },
        { img: "02.webp", content: "Sehr zuverlässig und unsere Erwartungen übertroffen. Die Nachbearbeitung ist stark — wir würden Liza jederzeit wieder buchen.", name: "Mia Lohmeier", role: "HR & Partnership Manager | flair" },
        { img: "03.webp", content: "Liza hat unsere dreitägige Messe professionell begleitet. Starke Detailaufnahmen und perfekt dokumentierte Präsentationen. Eine Freude, mit ihr zu arbeiten.", name: "Maria Kossivaki", role: "Event Specialist | Lloyd's Register" },
        { img: "04.webp", content: "Die Reaktionen auf die Fotos waren überwältigend positiv. Die Bilder sehen einfach fantastisch aus und fangen die Stimmung optimal ein.", name: "Marcia Fahrenheim", role: "Director | Factory Hammerbrooklyn" }
      ]
    },
    about: {
      title: "Liza Holiarchuk",
      p1: "Ich bin Event- und Businessfotografin mit Base in Hamburg und offizielle Fotografin der Hamburg Messe und Congress GmbH. Ich dokumentiere Events so, wie sie wirklich sind: Bühne, Publikum, Networking und die Details, die später für PR, Social und interne Kommunikation den Unterschied machen.",
      p2: "Neben Hamburg begleite ich Konferenzen und Corporate Events europaweit (z. B. Mailand, Amsterdam, Kopenhagen). Vor Ort arbeite ich ruhig, diskret und strukturiert. Die Lieferung erfolgt nahtlos über eine private, bei Bedarf passwortgeschützte Online-Galerie."
    },
    faq: {
      title: "FAQ",
      items: [
        { q: "Wie läuft die Buchung ab?", a: "Anfrage → kurzes Briefing → Angebot & Bestätigung → Event → Lieferung." },
        { q: "Was brauchen Sie von uns, damit es vor Ort reibungslos läuft?", a: "Grobe Timeline/Agenda, 1 Ansprechpartner, Zugang/Badge, 3–5 Must-haves (z.B. Speaker/VIPs/Branding/Teamfotos)." },
        { q: "Wann bekommen wir die Fotos?", a: "Meist in 2 Werktagen; Same-day Highlights auf Wunsch (kuratierte Auswahl für schnelle Kommunikation)." },
        { q: "Wie erhalten wir die Bilder und wie können wir sie teilen?", a: "Über private Online-Galerie; Link intern + mit Gästen teilbar; optional passwortgeschützt." },
        { q: "Welche Nutzungsrechte sind enthalten?", a: "Nutzungsrechte für Unternehmenskommunikation (Website, Social, PR) enthalten; Details nach Use Case." },
        { q: "Können Sie parallele Tracks/Stages abdecken?", a: "Ja, bei größeren Events parallel: Second Shooter möglich." },
        { q: "Arbeiten Sie auch außerhalb von Hamburg?", a: "Hamburg + Umgebung sowie deutschlandweit/europaweit nach Absprache. Partnerfotografen in Berlin, München, Frankfurt, Amsterdam, Wien, Zürich, Stockholm und Tallinn." },
        { q: "In welchen Sprachen arbeiten Sie?", a: "Englisch und Deutsch." }
      ]
    },
    finalCta: {
      title: "Verfügbarkeit prüfen &\nAngebot erhalten",
      btn: "Zur Kontaktanfrage"
    }
  },
  konferenzFotografie: {
    hero: {
      title: "Konferenzfotografin in Hamburg",
      subtitle: "Keynotes, Panels, Networking und Speaker-Porträts — konsistent festgehalten und in der Regel innerhalb von 48 Stunden geliefert. Auf Wunsch erste Highlights noch am selben Tag.",
    },
    intro: "Für Konferenzen, Kongresse und B2B-Events in Hamburg und deutschlandweit. Ich fotografiere so, dass Sie die Bilder direkt weiterverwenden können — für Presse, LinkedIn, den Event-Recap und Ihr Marketing im nächsten Jahr. Vertraut u. a. von internationalen Unternehmen und Verbänden, die auf verlässliche, planbare Bildergebnisse angewiesen sind.",
    whatYouGet: [
      "Keynotes & Bühne — Sprecherinnen und Sprecher im besten Moment: Gestik, Präsenz, die Slide im Hintergrund lesbar.",
      "Panels & Diskussionen — Interaktion statt steifer Reihenbilder. Blickkontakt, Reaktionen, der Austausch auf dem Podium.",
      "Networking & Pausen — die Gespräche, an die sich alle erinnern. Oft die wertvollsten Bilder für Ihre spätere Kommunikation.",
      "Speaker-Porträts — saubere, wiederverwendbare Porträts Ihrer Referentinnen und Referenten, on-site in wenigen Minuten.",
      "Publikum & Atmosphäre — volle Ränge, aufmerksame Gesichter, der Raum als Ganzes. Der Beleg dafür, dass Ihr Event funktioniert hat.",
      "Details & Branding — Bühnenbild, Logos, Roll-ups, Catering, Signage — die Bilder, die Sponsoren und Partner sehen wollen."
    ],
    consistentStyle: {
      title: "Bilder, die Sie sofort einsetzen können",
      desc: "Konsistente Bildsprache über den gesamten Tag — gleicher Look bei Keynote, Panel und Abendempfang. Keine Ausreißer, keine Lücken bei den wichtigen Momenten. Sie bekommen eine kuratierte Auswahl, nicht 3.000 Rohdateien zum Selbstsortieren."
    },
    howItWorks: [
      { step: "Vorab", desc: "Ich bitte um Ihre Agenda und die Namen der wichtigsten Personen — so verpasse ich weder den CEO auf der Bühne noch den entscheidenden Handshake." },
      { step: "Vor Ort", desc: "Diskret, planbar, ohne Ihren Ablauf zu stören. Ich weiß, wann ich vorne sein muss und wann ich mich zurücknehme." },
      { step: "Danach", desc: "Zweistufige Bearbeitung — Auswahl am selben Tag, finale Bearbeitung am nächsten mit frischem Blick. Private, passwortgeschützte Galerie in der Regel innerhalb von 48 Stunden. Erste Highlights auf Wunsch noch am Eventtag." }
    ],
    pricing: {
      title: "Umfang & Preise",
      desc: "Halbtags oder ganztags, für ein- und mehrtägige Kongresse. Speaker-Porträts und Social-Media-Content lassen sich ergänzen."
    },
    cta: {
      title: "Erzählen Sie mir von Ihrer Konferenz",
      btn: "Verfügbarkeit anfragen"
    },
    faq: [
      { q: "Wie schnell erhalte ich die Bilder?", a: "Die vollständige, bearbeitete Galerie liefere ich in der Regel innerhalb von 48 Stunden. Auf Wunsch bekommen Sie erste Highlights noch am selben Tag — ideal für Presse und Social Media während des Events." },
      { q: "Können Highlights schon während der Konferenz geliefert werden?", a: "Ja. Wenn Sie noch am Eventtag posten möchten, stelle ich eine kleine Auswahl bearbeiteter Bilder kurzfristig bereit." },
      { q: "Fotografieren Sie auch mehrtägige Kongresse?", a: "Ja, ein- und mehrtägige Formate. Bei längeren Kongressen stimmen wir vorab ab, welche Programmpunkte Priorität haben." },
      { q: "Was benötigen Sie vorab von uns?", a: "Die Agenda und die Namen der wichtigsten Personen (Vorstand, Keynote-Speaker, Ehrengäste). Damit stelle ich sicher, dass die entscheidenden Momente abgedeckt sind." },
      { q: "Sind die Bilder für Presse und Social Media freigegeben?", a: "Ja. Sie erhalten die Nutzungsrechte für Ihre Unternehmenskommunikation — Presse, Website, LinkedIn und internes Marketing." },
      { q: "Reisen Sie auch außerhalb Hamburgs?", a: "Ja. Basis ist Hamburg, ich arbeite aber deutschland- und europaweit. Reisekosten kläre ich transparent im Angebot." }
    ]
  },
  messeFotografie: {
    hero: {
      title: "Messefotografin in Hamburg",
      subtitle: "Standfotografie, Besucherinteraktionen und Branding-Aufnahmen, die Ihr Messe-Investment sichtbar machen — in der Regel innerhalb von 48 Stunden geliefert.",
    },
    intro: "Ein Messeauftritt kostet viel — Standbau, Team, Anreise. Gute Bilder sind das, was davon bleibt und was Sie das ganze Jahr über einsetzen können: für Vertrieb, Social Media, Rückblick und die Planung des nächsten Auftritts. Ich fotografiere für Aussteller auf der Hamburg Messe, im CCH und auf Leitmessen wie SMM, AGRITECHNICA und Aquatech.",
    whatYouGet: [
      "Der Stand in Aktion — nicht der leere Stand am Morgen, sondern der volle Stand mit Gästen und Gesprächen.",
      "Besucherinteraktionen — Ihr Team im Gespräch, echte Aufmerksamkeit, der Moment des Interesses.",
      "Produkte & Live-Demos — Ihre Lösung im Einsatz, verständlich ins Bild gesetzt.",
      "Branding & Details — Logos, Messaging, Standarchitektur, die Bilder, die Sponsoren und Geschäftsführung sehen wollen.",
      "Standpersonal & Porträts — saubere Aufnahmen Ihres Teams für Website und LinkedIn.",
      "Atmosphäre der Halle — der Kontext, der zeigt, wie präsent Sie auf der Messe waren."
    ],
    consistentStyle: {
      title: "Warum das für Ihr B2B-Marketing zählt",
      desc: "Messebilder sind kein Nachgedanke, sondern Content-Vorrat. Aus einem Messetag entstehen Beiträge, Vertriebsunterlagen und der visuelle Beleg für das nächste Budgetgespräch. Konsistente Bildsprache über den ganzen Stand hinweg — sofort einsetzbar."
    },
    howItWorks: [
      { step: "Vorab", desc: "Vorab stimmen wir ab, welche Zeitfenster wichtig sind (Standbesuche von VIPs, Demos, Pressetermine)." },
      { step: "Vor Ort", desc: "Vor Ort arbeite ich flexibel um Ihren Betrieb herum." },
      { step: "Danach", desc: "Auswahl am selben Tag, bearbeitete Galerie in der Regel innerhalb von 48 Stunden, Highlights auf Wunsch am selben Tag — ideal, um noch während der Messe zu posten." }
    ],
    pricing: {
      title: "Umfang & Preise",
      desc: "Link zu /de/preise"
    },
    cta: {
      title: "Erzählen Sie mir von Ihrem Messeauftritt",
      btn: "Anfragen"
    },
    faq: [
      { q: "Fotografieren Sie auf der Hamburg Messe und im CCH?", a: "Ja, regelmäßig — sowohl auf der Hamburg Messe als auch im Congress Center Hamburg und auf überregionalen Leitmessen." },
      { q: "Kann ich Bilder schon während der Messe für Social Media bekommen?", a: "Ja. Auf Wunsch liefere ich eine kleine Auswahl bearbeiteter Highlights noch am selben Tag." },
      { q: "Wie lange dauert die Standfotografie?", a: "Von einzelnen Stunden bis zu mehreren Messetagen — je nach Standgröße und Programm. Wir legen die Prioritäten vorab fest." },
      { q: "Erhalte ich die Nutzungsrechte fürs Marketing?", a: "Ja, für Ihre gesamte Unternehmenskommunikation — Website, Social Media, Vertrieb und Presse." },
      { q: "Reisen Sie zu Messen außerhalb Hamburgs?", a: "Ja, deutschland- und europaweit. Reisekosten kläre ich transparent im Angebot." }
    ]
  },
  corporateEventFotografie: {
    hero: {
      title: "Corporate Event Fotografin Hamburg",
      subtitle: "Preisverleihungen, interne Events, Firmenjubiläen und Executive-Dinner — diskret begleitet und schnell geliefert.",
    },
    intro: "Corporate Events erfordern eine Fotografin, die Marke und Moment versteht. Ich arbeite ruhig und diskret in jedem geschäftlichen Umfeld — ob bei einer Preisverleihung im Hamburger Hotel, einem All-Hands-Meeting in einem umgebauten Loft oder einem Executive-Dinner in einer exklusiven Location. Meine Bilder sind auf Ihre Unternehmenskommunikation zugeschnitten: clean, professionell und markenkonform. Zu meinen Kunden in Hamburg und Europa gehören u. a. das Plug and Play Tech Center, Lloyd's Register, Shell und Oyster Bay Venture Capital.",
    whatYouGet: [
      "Preisverleihungen & Galas",
      "Porträts von Führungskräften",
      "Dokumentation von Bühne und Präsentationen",
      "Team- und Gruppenfotos",
      "Location- und Atmosphären-Details",
      "Networking und Socializing",
      "Private Online-Galerie in der Regel innerhalb von 48h",
      "Markenkonsistente Bearbeitung aller Bilder"
    ],
    howItWorks: [
      { step: "Vorab-Call", desc: "Wir stimmen das Programm, Schlüsselmomente und den gewünschten Bildstil ab." },
      { step: "Ankunft vor Ort", desc: "Ich bin frühzeitig vor Ort, um die Location und Lichtverhältnisse zu prüfen." },
      { step: "Event-Begleitung", desc: "Diskrete und professionelle Begleitung — kein wichtiger Moment wird verpasst, ohne den Ablauf zu stören." },
      { step: "Bearbeitung", desc: "Konsistenter Look und Grading für alle gelieferten Bilder." },
      { step: "Lieferung", desc: "Private Galerie in der Regel innerhalb von 48 Stunden. Einfach teilbar mit HR, PR und Stakeholdern." }
    ],
    faq: [
      { q: "Können Sie in privaten oder geschlossenen Locations fotografieren?", a: "Ja. Ich habe Erfahrung mit exklusiven Venues, Hotels und zugangsbeschränkten Unternehmensstandorten. Bei Bedarf unterzeichne ich gerne NDAs." },
      { q: "Fotografieren Sie auch Preisverleihungen?", a: "Ja. Preisverleihungen sind eine meiner Spezialitäten — von der Bühne über den Trophäenmoment bis hin zu den Tischen und dem anschließenden Networking." },
      { q: "Können wir die Fotos für LinkedIn und unsere interne Kommunikation nutzen?", a: "Ja. Alle Bilder beinhalten die vollen Nutzungsrechte für Ihre interne und externe Unternehmenskommunikation." },
      { q: "Was ist mit Abendveranstaltungen bei wenig Licht?", a: "Kein Problem. Ich nutze lichtstarke Profi-Objektive und optimiere meine Ausrüstung für die jeweilige Location — egal ob heller Konferenzraum oder Award-Dinner bei Kerzenschein." },
      videoFaq.de,
      { q: "Wie lauten Ihre Stornierungsbedingungen?", a: "Die Bedingungen werden bei Buchung festgelegt. Bei Absagen innerhalb von 7 Tagen vor dem Event fällt in der Regel eine Teilgebühr an." },
      { q: "Übernehmen Sie auch Events an mehreren Standorten (z. B. morgens Hamburg, abends Berlin)?", a: "Bei eintägigen Events mit mehreren Standorten muss die Logistik passen. Wir besprechen das gerne individuell." },
      { q: "Gibt es Beispiele für Ihre Corporate Event Fotografie?", a: "Ja — in meinem Portfolio finden Sie Projekte für Plug and Play, Oyster Bay Venture Capital, IMMOJECTS, Shell und andere." }
    ]
  },
  portfolio: {
    meta: {
      title: "Portfolio",
      description: "Ausgewählte B2B-Eventfotografie aus Hamburg — Konferenzen, Messen und Corporate Events mit Projektüberblick, Bildauswahl und Lieferdetails."
    },
    title: "Portfolio",
    subtitle: "Konferenzen, Messen & Corporate Events — europaweit.",
    replyTime: "Ich melde mich in der Regel innerhalb von 24 Stunden."
  },
  kontakt: {
    meta: {
      title: "Kontakt",
      description: "Verfügbarkeit prüfen und Angebot für Ihre Konferenz, Messe oder Ihr Corporate Event anfragen. Antwort innerhalb von 24 Stunden."
    },
    title: "Lassen Sie uns über Ihr Event sprechen",
    subtitle: "Sende deine Anfrage – ich melde mich innerhalb von 24 Stunden.",
    directContact: "Direkte Kontaktaufnahme",
    nextSteps: "Wie es weitergeht",
    steps: ["Antwort in 24 Stunden", "Verfügbarkeit bestätigen + kurzes Angebot", "Optional: 15-Minuten-Call zur Abstimmung"],
    form: {
      name: "Name",
      email: "E-Mail",
      company: "Unternehmen",
      date: "Event-Datum",
      eventType: "Event-Typ",
      eventTypePlaceholder: "Bitte wählen",
      eventTypeOptions: { conference: "Konferenz", tradeShow: "Messe", corporate: "Corporate Event", other: "Anderes Format" },
      location: "Ort",
      locationPlaceholder: "z. B. Hamburg",
      duration: "Dauer",
      durationPlaceholder: "Bitte wählen",
      durationOptions: { short: "Kurz (~2h)", half: "Halbtags (~4h)", full: "Ganztags (~8h)", multi: "Mehrtägig" },
      budget: "Budget-Rahmen",
      budgetPlaceholder: "z. B. 1.200 €",
      howFound: "Wie sind Sie auf mich aufmerksam geworden?",
      howFoundPlaceholder: "Bitte wählen",
      howFoundOptions: {
        google: "Google Suche",
        linkedin: "LinkedIn",
        googleMaps: "Google Maps",
        cherrydeck: "Cherrydeck",
        referral: "Empfehlung / Wortpropaganda",
        other: "Anderes / Sonstiges"
      },
      referralWho: "Von wem wurden Sie empfohlen?",
      referralWhoPlaceholder: "Name oder Unternehmen...",
      otherSource: "Bitte geben Sie die Quelle an",
      otherSourcePlaceholder: "Wo haben Sie von mir gehört?...",
      message: "Nachricht / Event-Details",
      messagePlaceholder: "Weitere Details zu Ihrem Event...",
      privacyNote: "Ihre Daten werden sicher und entsprechend unserer Datenschutzerklärung verarbeitet.",
      submit: "Anfrage senden",
      sending: "Wird gesendet..."
    }
  },
  danke: {
    meta: { title: "Danke" },
    title: "Vielen Dank für Ihre Anfrage!",
    subtitle: "Ich werde mich in Kürze bei Ihnen melden.",
    messageSent: "Ihre Nachricht wurde erfolgreich gesendet. Ich werde mich in der Regel innerhalb der nächsten 24 Stunden bei Ihnen melden, um die Details zu besprechen.",
    back: "Zurück zur Startseite",
    toPortfolio: "Zum Portfolio"
  },
  footer: {
    rights: "Alle Rechte vorbehalten.",
    impressum: "Impressum",
    datenschutz: "Datenschutz",
    cookieSettings: "Cookie-Einstellungen",
    tagline: "B2B Eventfotografie — Konferenzen, Messen, Corporate Events. Hamburg & europaweit.",
    contactHeading: "Kontakt"
  },
  cookieBanner: {
    title: "Datenschutzeinstellungen",
    text: "Notwendige Cookies und Speicher nutzen wir immer, damit die Website funktioniert. Mit „Alle akzeptieren“ erlauben Sie zusätzlich Google Analytics, Microsoft Clarity und Vercel Analytics (Statistik) sowie Google Ads (Erfolgsmessung und Personalisierung von Anzeigen). Dabei können Daten in die USA übertragen werden. Mit „Notwendig“ bleiben diese Dienste aus. Ihre Wahl können Sie jederzeit über „Cookie-Einstellungen“ unten auf der Seite ändern.",
    moreInfo: "Mehr dazu in der",
    privacyLink: "Datenschutzerklärung",
    necessary: "Notwendig",
    acceptAll: "Alle akzeptieren"
  },
  notfound: {
    title: "Seite nicht gefunden",
    desc: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
    back: "Zurück zur Startseite"
  },
  pricing: {
    meta: {
      title: "Preise & Pakete — Eventfotografie Hamburg",
      description: `Eventfotografie in Hamburg ${formatFromPrice("de", PACKAGE_PRICES.halfDay)}. Pakete für 4, 6 und 8 Stunden, transparente Preise, individuelles Angebot innerhalb von 24 Stunden.`
    },
    hero: {
      title: "Preise & Pakete",
      subtitle: "Projektbasierte Tagessätze für professionelle Eventfotografie. Jedes Angebot wird individuell auf Ihr Event zugeschnitten."
    },
    heroDesc: "Die finalen Angebote richten sich nach der Komplexität der Agenda (parallele Sessions), der Logistik vor Ort, den gewünschten Ergebnissen und eventuellen Reisekosten.",
    packagesTitle: "Typische Budgets",
    priceLabel: "Preis",
    packagesSub: "Mindestbuchung: Halbtag (bis 4 Stunden). · Alle Preise verstehen sich zzgl. der gesetzlichen MwSt.",
    halbtags: {
      name: "Halbtag",
      range: formatFromPrice("de", PACKAGE_PRICES.halfDay),
      price: PACKAGE_PRICES.halfDay,
      duration: "Bis zu 4 Stunden vor Ort",
      ideal: "Panel-Diskussionen, kompakte Konferenzen, Networking-Events, eintägige Messestand-Begleitung.",
      includes: [
        "Bis zu 4 Stunden vor Ort",
        "Komplett bearbeitete Galerie (ca. 80–150 Bilder)",
        "Private Online-Galerie, in der Regel in 48h",
        "Nutzungsrechte für Ihre Unternehmenskommunikation"
      ]
    },
    erweitert: {
      name: "Erweitert",
      range: formatFromPrice("de", PACKAGE_PRICES.extended),
      price: PACKAGE_PRICES.extended,
      duration: "Bis zu 6 Stunden vor Ort",
      ideal: "Konferenzen mit anschließendem Get-together, lange Messetage, Firmenevents mit Abendprogramm.",
      includes: [
        "Bis zu 6 Stunden vor Ort",
        "Komplett bearbeitete Galerie (ca. 150–250 Bilder)",
        "Private Online-Galerie, in der Regel in 48h",
        "Nutzungsrechte für Ihre Unternehmenskommunikation"
      ]
    },
    ganztags: {
      name: "Ganztag",
      range: formatFromPrice("de", PACKAGE_PRICES.fullDay),
      price: PACKAGE_PRICES.fullDay,
      duration: "Bis zu 8 Stunden vor Ort",
      ideal: "Ganztägige Konferenzen, komplette Messebegleitung, Corporate Events, Preisverleihungen.",
      includes: [
        "Bis zu 8 Stunden vor Ort",
        "Komplett bearbeitete Galerie (ca. 200–400 Bilder)",
        "Private Online-Galerie, in der Regel in 48h",
        "Nutzungsrechte für Ihre Unternehmenskommunikation",
        "Optional: Erste Highlights am selben Tag"
      ]
    },
    mehrtagig: {
      name: "Mehrtägig",
      range: "Tagessatz auf Anfrage",
      note: "Ab dem zweiten Tag günstiger.",
      duration: "2+ Tage",
      ideal: "Messen, internationale Kongresse, Brand Activations und Events über mehrere Tage.",
      includes: [
        "Vollständige mehrtägige Begleitung",
        "Tägliche Highlights möglich",
        "Bearbeitete Galerie innerhalb von 3 Werktagen",
        "Nutzungsrechte für Ihre Unternehmenskommunikation",
        "Optional: Second Shooter für parallele Sessions"
      ]
    },
    priceFactors: {
      title: "Was den Preis beeinflusst",
      items: [
        "Messe mit frühem Start",
        "Mehrere Tage",
        "Zweiter Fotograf",
        "Erste Bilder am selben Tag",
        "Social-Clip",
        "Anreise außerhalb Hamburgs",
        "Erweiterte Nutzungsrechte für Werbung"
      ]
    },
    included: {
      title: "Immer inklusive",
      items: [
        "Professionelle Vollformatkamera + Backup-Body",
        "Konsistente Bildbearbeitung & Farbkorrektur",
        "Lieferung via privater Online-Galerie",
        "Volle Nutzungsrechte für die Unternehmenskommunikation",
        "Teilbarer Link für die interne Weitergabe",
        "Antwort auf Ihre Anfrage innerhalb von 24 Stunden"
      ]
    },
    addons: {
      title: "Add-ons",
      items: [
        { name: "Same-Day Selects", desc: "10–20 bearbeitete Bilder noch am selben Abend geliefert." },
        { name: "Second Photographer", desc: "Für parallele Sessions oder großflächige, mehrspurige Events." },
        { name: "Reisen (Europaweit)", desc: "Amsterdam, Mailand, Kopenhagen, Berlin und darüber hinaus. Individuell berechnet." }
      ]
    },
    cta: {
      title: "Individuelles Angebot anfragen",
      desc: "Erzählen Sie mir von Ihrem Event — Datum, Ort und gewünschte Leistungen. Sie erhalten ein klares, auf Ihr Projekt zugeschnittenes Angebot.",
      btn: "Angebot anfragen",
      reply: "Antwort innerhalb von 24 Stunden."
    },
    faq: {
      title: "FAQ",
      items: [
        { q: "Was kostet ein Eventfotograf in Hamburg?", a: `Meine Pakete beginnen ${formatFromPrice("de", PACKAGE_PRICES.halfDay)} für einen Halbtag (bis 4 Stunden). Der finale Preis hängt von Dauer, Umfang und Zusatzleistungen ab — Sie bekommen vorab ein festes Angebot, keine Schätzung.` },
        { q: "Gibt es Stundensätze?", a: "Ich arbeite mit Paketen für 4, 6 und 8 Stunden statt reinen Stundensätzen, weil Vorbereitung und Bearbeitung immer dazugehören. Für sehr kurze Formate finden wir eine passende Lösung." },
        { q: "Wann erhalte ich die Bilder?", a: "Die bearbeitete Galerie in der Regel innerhalb von 48 Stunden, Highlights auf Wunsch am selben Tag." },
        { q: "Fallen Reisekosten an?", a: "Innerhalb Hamburgs in der Regel nicht. Für Termine außerhalb weise ich Reisekosten transparent im Angebot aus." }
      ]
    }
  }
};

export type Dictionary = Omit<typeof de, "pricing"> & {
  pricing?: typeof de.pricing;
};
