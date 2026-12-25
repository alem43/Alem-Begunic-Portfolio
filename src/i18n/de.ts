import type { UI } from "./types";

export const de: UI = {
  meta: {
    title: "Alem Begunić | Full-Stack-Webentwickler · React, TypeScript, Node.js",
    description:
      "Full-Stack-Webentwickler aus Bosnien und Herzegowina. Ich entwickle schnelle, barrierefreie und suchmaschinenfreundliche Websites und Web-Apps mit React, TypeScript und Node.js.",
    locale: "de_AT",
  },
  nav: {
    home: "Alem Begunić, Startseite",
    work: "Arbeiten",
    services: "Leistungen",
    about: "Über mich",
    contact: "Kontakt",
    menu: "Menü",
    close: "Schließen",
    toLight: "Helles Design aktivieren",
    toDark: "Dunkles Design aktivieren",
    skip: "Zum Inhalt springen",
    cv: "Lebenslauf",
    language: "Sprache",
  },
  hero: {
    ledeBefore: "Full-Stack-Webentwickler. Ich baue",
    ledeEm: "schnelle",
    ledeAfter:
      ", barrierefreie und suchmaschinenfreundliche Websites und Web-Apps mit React, TypeScript und Node.js.",
    work: "Ausgewählte Arbeiten",
    contact: "Kontakt aufnehmen",
  },
  facts: {
    label: "Auf einen Blick",
    values: [
      { value: "99", label: "Lighthouse-Performance-Wert von Kalora, gemessen auf der Live-Website" },
      { value: "6", label: "Projekte veröffentlicht und online" },
      { value: "5.0", label: "Kundenbewertung auf Upwork (1 Bewertung)" },
      { value: "3", label: "Full-Stack-Apps im Produktivbetrieb, vom Frontend bis zur Datenbank" },
    ],
  },
  work: {
    titleBefore: "4 eigene Apps,",
    titleEm: "alle live",
    caseStudy: "Fallstudie",
    also: "Außerdem gebaut: {fillwright}, eine Browser-Erweiterung, die Formulare mit einem Klick ausfüllt. Übungsprojekte nach Designs aus der Figma Community: {furniro}, ein Möbelshop, und {mntn}, ein Wanderführer.",
  },
  services: {
    title: "Was ich mache",
    label: "Leistungen",
    rail: "Expertise",
    items: [
      {
        title: "Full-Stack-Web-Apps",
        body: "Frontends mit React und TypeScript auf Node.js-APIs, inklusive Authentifizierung, Datenbanken und Deployment aus einer Hand.",
        items: ["React / TanStack", "Hono REST-APIs", "Drizzle + SQL", "OAuth-Anmeldung"],
      },
      {
        title: "Pixelgenaue Frontends",
        body: "Figma-Designs als responsiver, wartbarer Code oder als Webflow-Website, die dem Design bis aufs Pixel entspricht.",
        items: ["Figma zu Code", "Webflow + CMS", "Responsive Layouts", "Interaktionen"],
      },
      {
        title: "Performance und technisches SEO",
        body: "Schnellere Seiten, die Suchmaschinen lesen können: vorher und nachher gemessen, damit hinter jeder Änderung eine Zahl steht.",
        items: [
          "Core Web Vitals",
          "Budgets für Bilder und Schriften",
          "Metadaten + strukturierte Daten",
          "Sitemaps",
        ],
      },
      {
        title: "Barrierefreiheit",
        body: "Websites, die mit Tastatur, Screenreader und reduzierter Bewegung funktionieren, nach WCAG 2.2 AA.",
        items: ["Semantisches HTML", "Tastatur + Fokus", "Kontrast", "Reduzierte Bewegung"],
      },
    ],
    processTitle: "So läuft ein Projekt ab",
    steps: [
      {
        title: "Briefing und Ausgangslage",
        body: "Wir legen die Ziele fest. Bei einer bestehenden Website mache ich zuerst ein Lighthouse- und Code-Audit, damit klar ist, wo wir starten.",
      },
      {
        title: "Sichtbar entwickeln",
        body: "Typisierter, komponentenbasierter Code mit Vorschau-Links während der Arbeit statt einer großen Enthüllung am Ende.",
      },
      {
        title: "Messen",
        body: "Performance, Barrierefreiheit und SEO werden vor jeder Veröffentlichung mit der Ausgangslage verglichen.",
      },
      {
        title: "Launch und Übergabe",
        body: "Deployment, kurze Dokumentation und ein Video, das alles Gelieferte zeigt.",
      },
    ],
    offersTitle: "Feste Angebote",
    offersIntro:
      "Klarer Umfang, klare Ergebnisse. Sagen Sie mir, welches Angebot passt, und ich schicke Ihnen einen Kostenvoranschlag.",
    offers: [
      {
        title: "Performance-Audit",
        body: "Eine messbare Analyse, warum Ihre Website langsam ist und was zuerst behoben werden sollte.",
        includes: [
          "Lighthouse- und Core-Web-Vitals-Ausgangswerte, mobil und Desktop",
          "Prüfung von Code und Assets",
          "Priorisierte Maßnahmenliste mit erwarteter Wirkung",
          "Optional: Ich setze die Maßnahmen um und messe erneut",
        ],
      },
      {
        title: "Landingpage aus Figma",
        body: "Ihr Design, pixelgenau und schnell umgesetzt.",
        includes: [
          "Responsives, semantisches HTML und CSS oder React",
          "Optimierte Bilder und Schriften",
          "SEO-Metadaten und Social-Media-Vorschauen",
          "Deployment auf Vercel oder Ihrem Hosting",
        ],
      },
      {
        title: "Webflow-Website",
        body: "Eine Webflow-Website, die Ihr Team ohne Entwickler bearbeiten kann.",
        includes: [
          "Pixelgenaue Umsetzung aus Figma",
          "Eingerichtete CMS-Sammlungen",
          "Individuelle Interaktionen",
          "Video-Einführung bei der Übergabe",
        ],
      },
    ],
    offerCta: "Dazu anfragen",
    offerPrefix: "Ich interessiere mich für",
  },
  about: {
    title: "Über mich",
    rail: "Profil",
    statement:
      "Ich studiere Software Engineering und veröffentliche lieber ein echtes Produkt als noch ein Tutorial.",
    paragraphs: [
      "Ich studiere Software Engineering an der Fakultät für Informationstechnologie in Mostar und entwickle daneben für das Web. Mein Hauptprojekt Kalora wurde von der Idee zur produktiven App mit echter Anmeldung, Datenbank und Sicherheitsprüfung, komplett von mir entwickelt.",
      "Mir sind die Dinge wichtig, die Nutzer spüren, aber selten sehen: wie schnell eine Seite lädt, ob sie mit der Tastatur funktioniert und ob Suchmaschinen sie lesen können. Ich messe das, statt zu raten.",
      "Ich bin offen für Freelance-Projekte und für ein Praktikum im Frontend- oder Full-Stack-Bereich in Bosnien und Herzegowina, Kroatien, Slowenien oder Österreich, vor Ort, hybrid oder remote.",
    ],
    timelineTitle: "Erfahrung und Ausbildung",
    timeline: [
      {
        when: "2026 -",
        what: "Freelance-Webentwickler und QA-Tester",
        where: "Upwork, remote",
        note: "Manueller QA-Auftrag für eine Web-App: End-to-End-Tests der Oberfläche und ein strukturierter Fehlerbericht. Bewertung 5,0.",
      },
      {
        when: "2026 -",
        what: "Bachelorstudium Software Engineering",
        where: "Fakultät für Informationstechnologie, Džemal-Bijedić-Universität Mostar",
        note: "Vierjähriges Fernstudium. Voraussichtlicher Abschluss 2030.",
      },
      {
        when: "Jan. 2026",
        what: "Webflow-Entwickler",
        where: "Marketingagentur",
        note: "Pixelgenaue, responsive Webflow-Websites aus Figma mit CMS-Sammlungen und individuellen Interaktionen.",
      },
      { when: "2022 - 2026", what: "Informatiktechniker", where: "Mješovita srednja škola Tešanj", note: "" },
    ],
    skillsTitle: "Kenntnisse",
    skills: [
      {
        group: "Frontend",
        items:
          "React, Next.js, TypeScript, JavaScript, HTML, CSS, SCSS, Tailwind CSS, TanStack Router / Start, Vite",
      },
      {
        group: "Backend und Daten",
        items: "Node.js, Hono, REST-APIs, Drizzle ORM, PostgreSQL, SQLite / Turso, Zod, OAuth, Webhooks",
      },
      {
        group: "Qualität",
        items:
          "Vitest, Playwright-End-to-End-Tests, Lighthouse, technisches SEO, Barrierefreiheit, manuelles Testen und Fehlerberichte",
      },
      {
        group: "Tools",
        items: "Git, GitHub, Vercel, Render, Netlify, Figma, Webflow, Chrome-Erweiterungen (MV3), Linux",
      },
      { group: "Außerdem", items: "C, C++, C#" },
      { group: "Sprachen", items: "Bosnisch, Kroatisch, Serbisch (Muttersprache), Englisch (fließend)" },
    ],
    quoteLabel: "Kundenfeedback",
    quoteBy: "Upwork-Kunde, manueller QA-Auftrag",
    portraitAlt: "Porträt von Alem Begunić",
  },
  contact: {
    rail: "Kontakt",
    booking: "Gespräch buchen",
    bookingNote: "15 Minuten, online",
    kicker: "Kontakt",
    titleBefore: "Bauen wir etwas",
    titleEm: "Schnelles.",
    copy: "E-Mail kopieren",
    copied: "Kopiert",
    copyFailed: "Kopieren fehlgeschlagen",
    copiedStatus: "E-Mail-Adresse in die Zwischenablage kopiert",
    notes: {
      upwork: "Für ein Projekt beauftragen",
      linkedin: "Praktika und Werdegang",
      github: "Code, auch von dieser Website",
      cv: "Eine Seite, druckbar",
    },
    form: {
      title: "Oder schreiben Sie mir",
      name: "Name",
      email: "E-Mail",
      message: "Nachricht",
      submit: "Nachricht senden",
      sending: "Wird gesendet…",
      success: "Danke, Ihre Nachricht ist unterwegs. Ich antworte per E-Mail.",
      error: "Etwas ist schiefgelaufen. Bitte schreiben Sie mir direkt an",
      subject: "Neue Nachricht über das Portfolio",
      privacyNote: "Name, E-Mail und Nachricht werden über Web3Forms übermittelt, damit ich antworten kann.",
      privacyLink: "Datenschutzerklärung",
    },
  },
  footer: {
    builtWith: "Erstellt mit Astro.",
    source: "Quellcode auf GitHub",
    top: "Nach oben",
    now: "Aktuell",
    accessibility: "Barrierefreiheit",
    audit: "Kostenloser Performance-Check",
    privacy: "Datenschutz",
  },
  now: {
    updated: "Dezember 2026",
    text: "Kalora und Pola, eine App zum Aufteilen von Gruppenkosten, sind online. Ich suche ein Praktikum im Frontend- oder Full-Stack-Bereich und studiere daneben Software Engineering an der FIT Mostar.",
  },
  caseStudy: {
    back: "Alle Arbeiten",
    role: "Rolle",
    stack: "Technologien",
    hosting: "Hosting",
    links: "Links",
    live: "Live-Website öffnen",
    source: "Quellcode",
    newTab: "(öffnet in neuem Tab)",
    idea: "Die Idee",
    built: "Was ich gebaut habe",
    decisions: "Entscheidungen",
    result: "Ergebnis",
    next: "Nächstes Projekt",
    liveSite: "Lighthouse, Live-Website",
    localBuild: "Lighthouse, lokaler Build",
    status: "Status",
    statuses: { building: "In Entwicklung", prelaunch: "Vor dem Launch" },
  },
  cv: {
    title: "Lebenslauf - Alem Begunić",
    description:
      "Lebenslauf von Alem Begunić, Full-Stack-Webentwickler, auf einer Seite: Erfahrung, Ausbildung, Projekte und Kenntnisse.",
    print: "Als PDF speichern",
    profileTitle: "Profil",
    profile:
      "Software-Engineering-Student, der Full-Stack-Webanwendungen konzipiert, entwickelt und veröffentlicht. Hat Kalora veröffentlicht, eine produktive App zur Ernährungsverfolgung, und einen bezahlten Kundenauftrag auf Upwork mit einer Bewertung von 5,0 abgeschlossen. Sucht ein Praktikum im Frontend- oder Full-Stack-Bereich in Bosnien und Herzegowina, Kroatien, Slowenien oder Österreich; umzugsbereit.",
    experienceTitle: "Erfahrung und Ausbildung",
    projectsTitle: "Projekte",
    skillsTitle: "Kenntnisse",
    location: "Tešanj, Bosnien und Herzegowina · Umzugsbereit",
  },
  audit: {
    title: "Kostenloser Performance-Check",
    description:
      "Prüfen Sie kostenlos die Lighthouse-Werte jeder Website und die wichtigsten Verbesserungen. Mit Google PageSpeed Insights.",
    heading: "Wie schnell ist Ihre Website?",
    intro:
      "Fügen Sie eine URL ein und erhalten Sie Lighthouse-Werte für Performance, Barrierefreiheit, Best Practices und SEO sowie die wichtigsten Verbesserungen. Der Test läuft über Google PageSpeed Insights mit einem mobilen Profil und dauert 20 bis 40 Sekunden.",
    label: "Website-URL",
    placeholder: "beispiel.at",
    submit: "Website prüfen",
    running: "Lighthouse läuft… das dauert 20 bis 40 Sekunden.",
    errorInvalid: "Das sieht nicht nach einer gültigen URL aus.",
    errorFailed:
      "Der Test ist fehlgeschlagen. Die Website blockiert eventuell automatische Tests oder der Dienst ist ausgelastet. Bitte versuchen Sie es in einer Minute erneut.",
    errorQuota: "Gerade laufen zu viele Tests. Bitte versuchen Sie es in ein paar Minuten erneut.",
    resultFor: "Ergebnisse für",
    metricsTitle: "Wichtige Kennzahlen",
    fixesTitle: "Wichtigste Verbesserungen",
    noFixes: "Keine größeren Probleme gefunden. Gute Arbeit.",
    ctaTitle: "Soll ich das beheben?",
    ctaBody:
      "Ich behebe Probleme bei Performance, SEO und Barrierefreiheit und messe danach erneut, damit Sie den Unterschied in Zahlen sehen.",
    ctaButton: "Kontakt aufnehmen",
    source: "Daten von Google PageSpeed Insights, mobil.",
    screenshotAlt: "Screenshot der getesteten Seite",
  },
  a11y: {
    title: "Erklärung zur Barrierefreiheit",
    description:
      "Wie diese Website WCAG 2.2 AA erfüllt, wie sie getestet wird und wie Sie ein Problem melden.",
    intro:
      "Diese Website soll für alle nutzbar sein, unabhängig von Gerät, Browser oder assistiven Technologien. Diese Erklärung gilt für alem-begunic-portfolio.vercel.app.",
    sections: [
      { title: "Standard", items: ["Die Website soll WCAG 2.2 auf Stufe AA erfüllen."] },
      {
        title: "Was umgesetzt ist",
        items: [
          "Semantisches HTML mit Landmarks, geordneten Überschriften und einem Link zum Überspringen",
          "Alles funktioniert mit der Tastatur, mit sichtbarem Fokusrahmen",
          "Text- und Bedienelementfarben erfüllen den AA-Kontrast in beiden Designs",
          "Animationen, sanftes Scrollen und das Intro werden deaktiviert, wenn Ihr System reduzierte Bewegung verlangt",
          "Bilder haben Textalternativen; dekorative Bilder sind für Screenreader ausgeblendet",
          "Jede Seite gibt ihre Sprache an; die Website ist auf Englisch, Bosnisch und Deutsch verfügbar",
        ],
      },
      {
        title: "Wie getestet wird",
        items: [
          "Automatische Lighthouse-Prüfungen bei jeder Änderung, die für Barrierefreiheit 100 Punkte erreichen müssen",
          "Manuelle Tastaturtests von Navigation, Menü, Formularen und Designwechsel",
        ],
      },
      {
        title: "Bekannte Einschränkungen",
        items: [
          "Projekt-Screenshots zeigen andere Websites; deren Text wird im Alternativtext beschrieben",
          "Ergebnisse des kostenlosen Performance-Checks stammen von Google PageSpeed Insights und können teilweise auf Englisch sein",
          "Verlinkte Live-Projekte sind eigene Websites und fallen nicht unter diese Erklärung",
        ],
      },
    ],
    contactTitle: "Problem melden",
    contactBefore: "Wenn etwas für Sie nicht funktioniert, schreiben Sie mir an",
    contactAfter: "Ich behebe es so schnell wie möglich.",
    updated: "Zuletzt geprüft: Dezember 2026",
  },
  privacy: {
    title: "Datenschutz\u00ADerklärung",
    description:
      "Welche personenbezogenen Daten diese Website verarbeitet, warum, wer sie erhält und welche Rechte Sie haben.",
    intro:
      "Diese Erklärung gilt für alem-begunic-portfolio.vercel.app. Die Website hat keine Benutzerkonten, keine Analyse und keine Werbung und setzt keine Cookies.",
    sections: [
      {
        title: "Verantwortlicher",
        items: [
          "Verantwortlich für die Verarbeitung personenbezogener Daten über diese Website ist Alem Begunić, Tešanj, Bosnien und Herzegowina.",
        ],
      },
      {
        title: "Kontaktformular",
        items: [
          "Wenn Sie eine Nachricht senden, gehen Ihr Name, Ihre E-Mail-Adresse und Ihre Nachricht an Web3Forms, den Dienst, der das Formular entgegennimmt und an mein E-Mail-Postfach weiterleitet.",
          "Ich nutze diese Daten nur, um Ihnen zu antworten und über die angefragte Arbeit zu sprechen. Rechtsgrundlage sind vorvertragliche Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. b DSGVO), andernfalls mein berechtigtes Interesse, Nachrichten zu beantworten (Art. 6 Abs. 1 lit. f DSGVO).",
          "Web3Forms wird von Web3Creative betrieben, einem Unternehmen in Kerala, Indien. Laut seinen FAQ speichert Web3Forms Einsendungen nicht, nachdem es sie weitergeleitet hat. Nachrichten bleiben in meinem Postfach, bis ich sie lösche; schreiben Sie mir, dann lösche ich Ihre.",
          "Das Formular enthält außerdem ein verstecktes Feld gegen Spam-Bots. Sonst wird nichts erhoben.",
        ],
      },
      {
        title: "Kostenloser Performance-Check",
        items: [
          "Wenn Sie den Check starten, sendet Ihr Browser die eingegebene Webadresse an Google PageSpeed Insights, das die Seite testet und die Ergebnisse zurückgibt. Google erhält dabei auch Ihre IP-Adresse und Browserdaten. Die Adresse wird weder an mich gesendet noch von dieser Website gespeichert.",
          "Bitte geben Sie keine Adressen ein, die personenbezogene Daten enthalten.",
        ],
      },
      {
        title: "Hosting",
        items: [
          "Die Website wird von Vercel gehostet. Vercel erhält beim Aufruf einer Seite Ihre IP-Adresse und Browserdaten und speichert sie in Server-Logs so lange, wie es die Datenschutzerklärung von Vercel beschreibt. Rechtsgrundlage ist mein berechtigtes Interesse am sicheren Betrieb der Website (Art. 6 Abs. 1 lit. f DSGVO).",
        ],
      },
      {
        title: "In Ihrem Browser gespeichert",
        items: [
          "theme: Ihre Wahl zwischen hellem und dunklem Design, falls Sie sie ändern.",
          "country-best: Ihre beste Serie im Länderspiel auf der 404-Seite.",
          "Beide Werte bleiben im lokalen Speicher (Local Storage) Ihres Browsers, werden nie an mich gesendet und lassen sich in den Browser-Einstellungen löschen.",
        ],
      },
      {
        title: "Übermittlung in Drittländer",
        items: [
          "Vercel und Google sind nach dem EU-US Data Privacy Framework zertifiziert, das die Übermittlung Ihrer Daten an sie in die USA abdeckt. Web3Forms wird von Indien aus betrieben, für das die EU kein angemessenes Datenschutzniveau festgestellt hat; der Auftragsverarbeitungsvertrag von Web3Forms beschreibt, wie es mit den Daten umgeht.",
        ],
      },
      {
        title: "Ihre Rechte",
        items: [
          "Sie können Auskunft, Berichtigung oder Löschung Ihrer Daten verlangen, die Einschränkung der Verarbeitung verlangen oder ihr widersprechen und eine Kopie in einem übertragbaren Format erhalten.",
          "Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde beschweren: in Bosnien und Herzegowina bei der Agentur für den Schutz personenbezogener Daten, in der EU bei der Behörde des Landes, in dem Sie leben oder arbeiten.",
        ],
      },
    ],
    contactTitle: "Kontakt",
    contactBefore: "Bei Fragen oder Anliegen zum Datenschutz schreiben Sie mir an",
    contactAfter: ". Ich antworte innerhalb eines Monats.",
    updated: "Zuletzt aktualisiert: 25. Dezember 2026",
  },
  scores: {
    performance: "Performance",
    accessibility: "Barrierefreiheit",
    bestPractices: "Best Practices",
    seo: "SEO",
    short: ["Perf.", "Barr.", "BP", "SEO"],
  },
};
