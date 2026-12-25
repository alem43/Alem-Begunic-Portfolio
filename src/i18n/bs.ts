import type { UI } from "./types";

export const bs: UI = {
  meta: {
    title: "Alem Begunić | Full-stack web developer · React, TypeScript, Node.js",
    description:
      "Full-stack web developer iz Bosne i Hercegovine. Pravim brze i pristupačne web stranice i aplikacije prilagođene pretraživačima, u Reactu, TypeScriptu i Node.js-u.",
    locale: "bs_BA",
  },
  nav: {
    home: "Alem Begunić, početna",
    work: "Radovi",
    services: "Usluge",
    about: "O meni",
    contact: "Kontakt",
    menu: "Meni",
    close: "Zatvori",
    toLight: "Uključi svijetlu temu",
    toDark: "Uključi tamnu temu",
    skip: "Preskoči na sadržaj",
    cv: "CV",
    language: "Jezik",
  },
  hero: {
    ledeBefore: "Full-stack web developer. Pravim",
    ledeEm: "brze",
    ledeAfter:
      ", pristupačne web stranice i aplikacije prilagođene pretraživačima, u Reactu, TypeScriptu i Node.js-u.",
    work: "Odabrani radovi",
    contact: "Kontaktiraj me",
  },
  facts: {
    label: "Ukratko",
    values: [
      { value: "99", label: "Lighthouse ocjena performansi za Kaloru, izmjerena na živoj stranici" },
      { value: "6", label: "Projekti objavljeni i dostupni na webu" },
      { value: "5.0", label: "Ocjena klijenta na Upworku (1 recenzija)" },
      { value: "3", label: "Full-stack aplikacije u produkciji, od frontenda do baze podataka" },
    ],
  },
  work: {
    titleBefore: "4 moje aplikacije",
    titleEm: "online",
    caseStudy: "Studija slučaja",
    also: "Napravio sam i {fillwright}, ekstenziju za preglednik koja popunjava forme jednim klikom. Vježbovni projekti prema dizajnima iz Figma Communityja: {furniro}, trgovina namještaja, i {mntn}, vodič za planinarenje.",
  },
  services: {
    title: "Čime se bavim",
    label: "Usluge",
    rail: "Ekspertiza",
    items: [
      {
        title: "Full-stack web aplikacije",
        body: "React i TypeScript frontend na Node.js API-jima, s autentifikacijom, bazama podataka i deployem od početka do kraja.",
        items: ["React / TanStack", "Hono REST API-ji", "Drizzle + SQL", "OAuth prijava"],
      },
      {
        title: "Frontend do piksela",
        body: "Figma dizajn pretvoren u responzivan kod koji se lako održava, ili Webflow stranica koja prati dizajn do piksela.",
        items: ["Figma u kod", "Webflow + CMS", "Responzivni rasporedi", "Interakcije"],
      },
      {
        title: "Performanse i tehnički SEO",
        body: "Brže stranice koje pretraživači mogu pročitati: mjereno prije i poslije, tako da iza svake promjene stoji broj.",
        items: [
          "Core Web Vitals",
          "Budžet za slike i fontove",
          "Metapodaci + strukturirani podaci",
          "Sitemape",
        ],
      },
      {
        title: "Pristupačnost",
        body: "Stranice koje rade s tastaturom, čitačem ekrana i smanjenim pokretima, prema standardu WCAG 2.2 AA.",
        items: ["Semantički HTML", "Tastatura + fokus", "Kontrast", "Smanjeni pokreti"],
      },
    ],
    processTitle: "Kako teče projekat",
    steps: [
      {
        title: "Brief i polazna tačka",
        body: "Dogovorimo ciljeve. Za postojeću stranicu prvo uradim Lighthouse i pregled koda, da znamo odakle krećemo.",
      },
      {
        title: "Gradnja na vidiku",
        body: "Tipiziran kod podijeljen u komponente, uz preview linkove usput, a ne jedno veliko otkrivanje na kraju.",
      },
      {
        title: "Mjerenje",
        body: "Performanse, pristupačnost i SEO provjeravaju se u odnosu na polaznu tačku prije objave.",
      },
      {
        title: "Objava i predaja",
        body: "Deploy, kratka dokumentacija i video koji prolazi kroz sve što je urađeno.",
      },
    ],
    offersTitle: "Fiksne ponude",
    offersIntro: "Jasan obim, jasni rezultati. Javi mi koja ti odgovara i poslat ću ponudu.",
    offers: [
      {
        title: "Audit performansi",
        body: "Izmjerena analiza zašto je stranica spora i šta prvo popraviti.",
        includes: [
          "Polazne Lighthouse i Core Web Vitals vrijednosti, mobilno i desktop",
          "Pregled koda i resursa",
          "Lista popravki po prioritetu s očekivanim efektom",
          "Opcionalno: uradim popravke i ponovo izmjerim",
        ],
      },
      {
        title: "Landing stranica iz Figme",
        body: "Tvoj dizajn, napravljen do piksela i brz.",
        includes: [
          "Responzivan, semantički HTML i CSS ili React",
          "Optimizovane slike i fontovi",
          "SEO metapodaci i pregledi za društvene mreže",
          "Objava na Vercelu ili tvom hostingu",
        ],
      },
      {
        title: "Webflow stranica",
        body: "Webflow stranica koju tvoj tim može uređivati bez developera.",
        includes: [
          "Izrada do piksela iz Figme",
          "Postavljene CMS kolekcije",
          "Prilagođene interakcije",
          "Video uputstvo pri predaji",
        ],
      },
    ],
    offerCta: "Pitaj za ovo",
    offerPrefix: "Zanima me",
  },
  about: {
    title: "O meni",
    rail: "Profil",
    statement: "Student softverskog inženjerstva koji radije objavi pravi proizvod nego još jedan tutorijal.",
    paragraphs: [
      "Studiram softversko inženjerstvo na Fakultetu informacijskih tehnologija u Mostaru i uz studij radim za web. Moj glavni projekat, Kalora, prešao je put od ideje do aplikacije u produkciji, s pravom prijavom, bazom podataka i sigurnosnim pregledom. Sve sam napravio sam.",
      "Stalo mi je do stvari koje korisnici osjete, a rijetko vide: koliko se brzo stranica učita, radi li s tastaturom i mogu li je pretraživači pročitati. Te stvari mjerim umjesto da nagađam.",
      "Otvoren sam za freelance projekte i za frontend ili full-stack praksu u Bosni i Hercegovini, Hrvatskoj, Sloveniji ili Austriji, uživo, hibridno ili na daljinu.",
    ],
    timelineTitle: "Iskustvo i obrazovanje",
    timeline: [
      {
        when: "2026 -",
        what: "Freelance web developer i QA tester",
        where: "Upwork, na daljinu",
        note: "Ugovor za ručno testiranje web aplikacije: testiranje interfejsa od početka do kraja i strukturiran izvještaj o greškama. Ocjena 5.0.",
      },
      {
        when: "2026 -",
        what: "Softversko inženjerstvo, prvi ciklus",
        where: "Fakultet informacijskih tehnologija, Univerzitet „Džemal Bijedić“ u Mostaru",
        note: "Četverogodišnji studij, učenje na daljinu. Očekivani završetak 2030.",
      },
      {
        when: "Jan. 2026",
        what: "Webflow developer",
        where: "Marketinška agencija",
        note: "Responzivne Webflow stranice po Figma dizajnu do piksela, s CMS kolekcijama i prilagođenim interakcijama.",
      },
      {
        when: "2022 - 2026",
        what: "Tehničar računarstva",
        where: "Mješovita srednja škola Tešanj",
        note: "",
      },
    ],
    skillsTitle: "Vještine",
    skills: [
      {
        group: "Frontend",
        items:
          "React, Next.js, TypeScript, JavaScript, HTML, CSS, SCSS, Tailwind CSS, TanStack Router / Start, Vite",
      },
      {
        group: "Backend i podaci",
        items: "Node.js, Hono, REST API-ji, Drizzle ORM, PostgreSQL, SQLite / Turso, Zod, OAuth, webhookovi",
      },
      {
        group: "Kvalitet",
        items:
          "Vitest, Playwright end-to-end testovi, Lighthouse, tehnički SEO, pristupačnost, ručno testiranje i izvještaji o greškama",
      },
      {
        group: "Alati",
        items: "Git, GitHub, Vercel, Render, Netlify, Figma, Webflow, Chrome ekstenzije (MV3), Linux",
      },
      { group: "Također", items: "C, C++, C#" },
      { group: "Jezici", items: "Bosanski, hrvatski, srpski (maternji), engleski (tečno)" },
    ],
    quoteLabel: "Utisak klijenta",
    quoteBy: "Klijent na Upworku, ugovor za ručno testiranje",
    portraitAlt: "Portret Alema Begunića",
  },
  contact: {
    rail: "Javi se",
    booking: "Zakaži poziv",
    bookingNote: "15 minuta, online",
    kicker: "Kontakt",
    titleBefore: "Napravimo nešto",
    titleEm: "brzo.",
    copy: "Kopiraj email",
    copied: "Kopirano",
    copyFailed: "Kopiranje nije uspjelo",
    copiedStatus: "Email adresa je kopirana",
    notes: {
      upwork: "Angažuj me za projekat",
      linkedin: "Prakse i radno iskustvo",
      github: "Kod, uključujući ovu stranicu",
      cv: "Jedna stranica, za printanje",
    },
    form: {
      title: "Ili pošalji poruku",
      name: "Ime",
      email: "Email",
      message: "Poruka",
      submit: "Pošalji poruku",
      sending: "Šaljem…",
      success: "Hvala, poruka je poslana. Odgovorit ću na email.",
      error: "Nešto nije u redu. Piši mi direktno na",
      subject: "Nova poruka s portfolija",
      privacyNote:
        "Vaše ime, e-mail i poruka šalju se putem servisa Web3Forms kako bih vam mogao odgovoriti.",
      privacyLink: "Politika privatnosti",
    },
  },
  footer: {
    builtWith: "Napravljeno u Astru.",
    source: "Kod na GitHubu",
    top: "Nazad na vrh",
    now: "Sada",
    accessibility: "Pristupačnost",
    audit: "Besplatna provjera brzine",
    privacy: "Privatnost",
  },
  now: {
    updated: "decembar 2026.",
    text: "Kalora i Pola, aplikacija za dijeljenje troškova u grupi, su objavljene. Tražim frontend ili full-stack praksu dok studiram softversko inženjerstvo na FIT-u u Mostaru.",
  },
  caseStudy: {
    back: "Svi radovi",
    role: "Uloga",
    stack: "Tehnologije",
    hosting: "Hosting",
    links: "Linkovi",
    live: "Otvori stranicu",
    source: "Izvorni kod",
    newTab: "(otvara se u novoj kartici)",
    idea: "Ideja",
    built: "Šta sam napravio",
    decisions: "Odluke",
    result: "Rezultat",
    next: "Sljedeći projekat",
    liveSite: "Lighthouse, živa stranica",
    localBuild: "Lighthouse, lokalni build",
    status: "Status",
    statuses: { building: "U izradi", prelaunch: "Pred objavu" },
  },
  cv: {
    title: "CV - Alem Begunić",
    description:
      "CV Alema Begunića, full-stack web developera, na jednoj stranici: iskustvo, obrazovanje, projekti i vještine.",
    print: "Sačuvaj kao PDF",
    profileTitle: "Profil",
    profile:
      "Student softverskog inženjerstva koji osmišljava, pravi i objavljuje full-stack web aplikacije. Objavio Kaloru, aplikaciju za praćenje ishrane koja je u produkciji, i završio plaćeni posao za klijenta na Upworku s ocjenom 5.0. Traži frontend ili full-stack praksu u Bosni i Hercegovini, Hrvatskoj, Sloveniji ili Austriji; spreman na preseljenje.",
    experienceTitle: "Iskustvo i obrazovanje",
    projectsTitle: "Projekti",
    skillsTitle: "Vještine",
    location: "Tešanj, Bosna i Hercegovina · Spreman na preseljenje",
  },
  audit: {
    title: "Besplatna provjera brzine",
    description:
      "Besplatno provjeri Lighthouse ocjene bilo koje stranice i najvažnije popravke. Pokreće Google PageSpeed Insights.",
    heading: "Koliko je brza tvoja stranica?",
    intro:
      "Zalijepi URL i dobij Lighthouse ocjene za performanse, pristupačnost, najbolje prakse i SEO, plus popravke koje najviše znače. Provjera koristi Google PageSpeed Insights s mobilnim profilom i traje 20 do 40 sekundi.",
    label: "URL stranice",
    placeholder: "primjer.ba",
    submit: "Provjeri stranicu",
    running: "Lighthouse radi… ovo traje 20 do 40 sekundi.",
    errorInvalid: "Ovo ne izgleda kao ispravan URL.",
    errorFailed:
      "Provjera nije uspjela. Stranica možda blokira automatske testove ili je servis zauzet. Pokušaj ponovo za minutu.",
    errorQuota: "Trenutno ima previše provjera. Pokušaj ponovo za nekoliko minuta.",
    resultFor: "Rezultati za",
    metricsTitle: "Ključne metrike",
    fixesTitle: "Najvažnije popravke",
    noFixes: "Nema većih problema. Odličan posao.",
    ctaTitle: "Želiš da ovo popravim?",
    ctaBody:
      "Popravljam probleme s performansama, SEO-om i pristupačnošću i ponovo mjerim, pa razliku vidiš u brojevima.",
    ctaButton: "Kontaktiraj me",
    source: "Podaci iz Google PageSpeed Insightsa, mobilno.",
    screenshotAlt: "Snimak testirane stranice",
  },
  a11y: {
    title: "Izjava o pristupačnosti",
    description: "Kako ova stranica ispunjava WCAG 2.2 AA, kako se testira i kako prijaviti problem.",
    intro:
      "Želim da ovu stranicu može koristiti svako, bez obzira na uređaj, preglednik ili pomoćnu tehnologiju. Izjava se odnosi na alem-begunic-portfolio.vercel.app.",
    sections: [
      {
        title: "Standard",
        items: ["Cilj stranice je da ispuni WCAG 2.2 na nivou AA."],
      },
      {
        title: "Šta je urađeno",
        items: [
          "Semantički HTML s orijentirima, naslovima po redu i linkom za preskakanje",
          "Sve radi s tastaturom, uz vidljiv okvir fokusa",
          "Boje teksta i interfejsa ispunjavaju AA kontrast u obje teme",
          "Animacije, glatko skrolanje i uvod se isključuju kada sistem traži smanjene pokrete",
          "Slike imaju tekstualne opise; dekorativne su skrivene od čitača ekrana",
          "Svaka stranica navodi svoj jezik; stranica je dostupna na engleskom, bosanskom i njemačkom",
        ],
      },
      {
        title: "Kako se testira",
        items: [
          "Automatske Lighthouse provjere pri svakoj promjeni, s obaveznom ocjenom 100 za pristupačnost",
          "Ručno testiranje tastaturom: navigacija, meni, forme i promjena teme",
        ],
      },
      {
        title: "Poznata ograničenja",
        items: [
          "Snimci projekata prikazuju druge web stranice; njihov tekst je opisan u alt tekstu",
          "Rezultati besplatne provjere brzine dolaze iz Google PageSpeed Insightsa i mogu biti djelimično na engleskom",
          "Povezani projekti su zasebne stranice i ova izjava ih ne obuhvata",
        ],
      },
    ],
    contactTitle: "Prijavi problem",
    contactBefore: "Ako ti nešto ne radi, piši mi na",
    contactAfter: "i popravit ću to čim prije mogu.",
    updated: "Posljednja provjera: decembar 2026.",
  },
  privacy: {
    title: "Politika privatnosti",
    description: "Koje lične podatke ova stranica obrađuje, zašto, ko ih prima i koja su vaša prava.",
    intro:
      "Ova politika se odnosi na alem-begunic-portfolio.vercel.app. Stranica nema korisničke račune, analitiku ni reklame i ne postavlja kolačiće.",
    sections: [
      {
        title: "Ko je odgovoran",
        items: [
          "Kontrolor ličnih podataka koji se obrađuju putem ove stranice je Alem Begunić, Tešanj, Bosna i Hercegovina.",
        ],
      },
      {
        title: "Kontakt forma",
        items: [
          "Kada pošaljete poruku, vaše ime, e-mail adresa i poruka idu servisu Web3Forms, koji prima formu i prosljeđuje je u moj e-mail sandučić.",
          "Koristim ih samo da vam odgovorim i razgovaram o poslu za koji pitate. Pravni osnov su radnje koje tražite prije mogućeg ugovora (GDPR čl. 6(1)(b)), a inače moj legitimni interes da odgovaram na poruke (čl. 6(1)(f)).",
          "Web3Forms vodi Web3Creative, firma iz Kerale u Indiji. Prema njihovim čestim pitanjima, ne čuvaju poruke nakon što ih proslijede. Poruke ostaju u mom sandučiću dok ih ne obrišem; pišite mi i obrisat ću vašu.",
          "Forma ima i skriveno polje koje hvata spam botove. Ništa drugo se ne prikuplja.",
        ],
      },
      {
        title: "Besplatna provjera brzine",
        items: [
          "Kada pokrenete provjeru, vaš preglednik šalje unesenu web adresu servisu Google PageSpeed Insights, koji testira tu stranicu i vraća rezultate. Google pritom prima i vašu IP adresu i podatke o pregledniku. Adresa se ne šalje meni niti je ova stranica čuva.",
          "Molim vas da ne unosite adrese koje sadrže lične podatke.",
        ],
      },
      {
        title: "Hosting",
        items: [
          "Stranicu hostuje Vercel, koji prima vašu IP adresu i podatke o pregledniku kada otvorite stranicu i čuva ih u zapisima zahtjeva onoliko dugo koliko navodi Vercelova politika privatnosti. Pravni osnov je moj legitimni interes da stranica radi i bude sigurna (čl. 6(1)(f)).",
        ],
      },
      {
        title: "Spremljeno u vašem pregledniku",
        items: [
          "theme: vaš izbor svijetle ili tamne teme, ako ga promijenite.",
          "country-best: vaš najbolji niz u igri s državama na stranici 404.",
          "Oba podatka ostaju u lokalnoj memoriji (local storage) vašeg preglednika, nikad se ne šalju meni i možete ih obrisati u postavkama preglednika.",
        ],
      },
      {
        title: "Prijenos podataka",
        items: [
          "Vercel i Google su certificirani prema Okviru za privatnost podataka EU-SAD, koji pokriva prijenos vaših podataka njima u Sjedinjene Američke Države. Web3Forms radi iz Indije, za koju EU nije utvrdila odgovarajući nivo zaštite podataka; njihov ugovor o obradi podataka opisuje kako postupaju s podacima.",
        ],
      },
      {
        title: "Vaša prava",
        items: [
          "Možete tražiti pristup svojim podacima, njihovu ispravku ili brisanje, ograničenje ili prestanak obrade, te kopiju u prenosivom formatu.",
          "Možete podnijeti prigovor nadzornom tijelu: u Bosni i Hercegovini Agenciji za zaštitu ličnih podataka, a u EU tijelu u državi u kojoj živite ili radite.",
        ],
      },
    ],
    contactTitle: "Kontakt",
    contactBefore: "Za svako pitanje ili zahtjev u vezi s privatnošću pišite mi na",
    contactAfter: ". Odgovaram u roku od mjesec dana.",
    updated: "Posljednja izmjena: 25. decembar 2026.",
  },
  scores: {
    performance: "Performanse",
    accessibility: "Pristupačnost",
    bestPractices: "Najbolje prakse",
    seo: "SEO",
    short: ["Perf.", "Prist.", "Prakse", "SEO"],
  },
};
