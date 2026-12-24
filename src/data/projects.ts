import type { ImageMetadata } from "astro";
import type { Lang } from "../i18n/ui";
import kalora from "../assets/projects/kalora.webp";
import geotagger from "../assets/projects/geotagger.webp";
import furniro from "../assets/projects/furniro.webp";
import mntn from "../assets/projects/mntn.webp";
import pola from "../assets/projects/pola.webp";
import fillwright from "../assets/projects/fillwright.webp";
import hunch from "../assets/projects/hunch.webp";

export interface Lighthouse {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  source: "live" | "local";
}

export interface ProjectCopy {
  kind: string;
  summary: string;
  role: string;
  idea: string;
  highlights: string[];
  decisions: { title: string; body: string }[];
  result: string;
  imageAlt: string;
  /** Short line next to the project on the home page, with a number only if it reads well alone. */
  proof?: { value?: string; label: string };
}

export type ProjectStatus = "building" | "prelaunch";

export interface Project {
  slug: string;
  name: string;
  stack: string[];
  hosting?: string[];
  live?: string;
  source?: string;
  status?: ProjectStatus;
  onCv?: boolean;
  /** Shown large in the home page row. The rest go into the "Also built" line. */
  featured?: boolean;
  image: ImageMetadata;
  lighthouse?: Lighthouse;
  copy: Record<Lang, ProjectCopy>;
}

export const projects: Project[] = [
  {
    slug: "kalora",
    featured: true,
    name: "Kalora",
    stack: [
      "React",
      "TypeScript",
      "TanStack Start",
      "Tailwind CSS",
      "Hono",
      "Drizzle ORM",
      "Turso",
      "Zod",
      "Google OAuth",
    ],
    hosting: ["Vercel", "Render"],
    live: "https://kalora.vercel.app",
    source: "https://github.com/alem43/kalora",
    image: kalora,
    lighthouse: { performance: 99, accessibility: 96, bestPractices: 96, seo: 100, source: "live" },
    copy: {
      en: {
        kind: "Full-stack nutrition tracking app",
        summary:
          "Built solo from idea to production. Kalora logs what you eat with its time, grams and calories so the food you enjoy still fits the goals you set.",
        role: "Solo: product, design, frontend, backend, deployment",
        idea: "Most trackers ask what you ate. Kalora also asks when. Your body handles food differently across the day, so Kalora tracks meal timing alongside calories and helps you eat in sync with your rhythm.",
        highlights: [
          "REST API, database schema, email and Google OAuth sign-in, responsive React frontend",
          "Personalized calorie targets and meal-timing insights over 30-day windows",
          "Local USDA food index that ranks generic foods above branded ones for accurate search",
          "Hardened for launch: CSP and security headers, measured performance, preview deploys, rollback plan",
        ],
        decisions: [
          {
            title: "Generic foods first",
            body: "A local index built from USDA data (Foundation, SR Legacy, FNDDS) ranks generic foods above branded and restaurant items, while explicit brand searches still work.",
          },
          {
            title: "Unknown stays unknown",
            body: "Missing fiber or sugar values are stored as unknown instead of zero, so totals never pretend to be more precise than the data.",
          },
          {
            title: "Rules, not AI",
            body: "Meal notes come from transparent rules with carefully checked wording, and are never presented as AI or medical advice.",
          },
          {
            title: "Two separate jobs",
            body: "Logging food and checking a food before you eat it are separate flows, each with its own entry point and search.",
          },
          {
            title: "Safe releases",
            body: "CSP and security headers, preview deployments before production, and a database backup and rollback plan before every migration.",
          },
        ],
        result:
          "Live in production at kalora.vercel.app, scoring 99 for performance and 100 for SEO in Lighthouse on the live site.",
        proof: { value: "99", label: "for performance in Lighthouse, measured on the live site" },
        imageAlt:
          "Kalora landing page: the headline “Enjoy your food. Understand it. Make it fit your goals.” beside a burger",
      },
      bs: {
        kind: "Full-stack aplikacija za praćenje ishrane",
        summary:
          "Sam sam je napravio od ideje do produkcije. Kalora bilježi šta jedeš, s vremenom, gramima i kalorijama, kako bi hrana u kojoj uživaš i dalje odgovarala ciljevima koje si postavio.",
        role: "Samostalno: proizvod, dizajn, frontend, backend, deploy",
        idea: "Većina aplikacija za kalorije tretira hranu kao nešto što treba ograničiti. Kalora ide suprotnim putem: uživaj u hrani koju voliš, razumij porcije i unos i uklopi to u svoje ciljeve.",
        highlights: [
          "REST API, šema baze podataka, prijava emailom i Google OAuth-om, responzivan React frontend",
          "Personalizovani kalorijski ciljevi i uvidi o vremenu obroka kroz periode od 30 dana",
          "Lokalni USDA indeks hrane koji generičke namirnice rangira ispred brendiranih za tačniju pretragu",
          "Pripremljena za objavu: CSP i sigurnosna zaglavlja, mjerene performanse, preview deployevi, plan za vraćanje",
        ],
        decisions: [
          {
            title: "Prvo generičke namirnice",
            body: "Lokalni indeks napravljen od USDA podataka (Foundation, SR Legacy, FNDDS) rangira generičke namirnice ispred brendiranih i restoranskih, a pretraga po brendu i dalje radi.",
          },
          {
            title: "Nepoznato ostaje nepoznato",
            body: "Vlakna ili šećer koji nedostaju čuvaju se kao nepoznata vrijednost, a ne kao nula, pa zbirovi nikad ne glume veću preciznost od podataka.",
          },
          {
            title: "Pravila, ne AI",
            body: "Bilješke uz obroke dolaze iz jasnih pravila s pažljivo provjerenim tekstom i nikad se ne predstavljaju kao AI ili medicinski savjet.",
          },
          {
            title: "Dva odvojena zadatka",
            body: "Unos hrane i provjera hrane prije jela su odvojeni tokovi, svaki sa svojim ulazom i pretragom.",
          },
          {
            title: "Sigurne objave",
            body: "CSP i sigurnosna zaglavlja, preview deployevi prije produkcije te backup baze i plan za vraćanje prije svake migracije.",
          },
        ],
        result:
          "U produkciji na kalora.vercel.app, s Lighthouse ocjenom 99 za performanse i 100 za SEO na živoj stranici.",
        proof: { value: "99", label: "za performanse u Lighthouseu, mjereno na live stranici" },
        imageAlt:
          "Početna stranica Kalore: naslov „Enjoy your food. Understand it. Make it fit your goals.“ pored burgera",
      },
      de: {
        kind: "Full-Stack-App zur Ernährungsverfolgung",
        summary:
          "Allein von der Idee bis zum Produktivbetrieb entwickelt. Kalora erfasst, was Sie essen, mit Uhrzeit, Gramm und Kalorien, damit das Essen, das Sie genießen, weiterhin zu Ihren Zielen passt.",
        role: "Allein: Produkt, Design, Frontend, Backend, Deployment",
        idea: "Die meisten Kalorien-Apps behandeln Essen als etwas, das man einschränken muss. Kalora geht den umgekehrten Weg: Genießen Sie, was Sie mögen, verstehen Sie Portionen und Aufnahme und bringen Sie beides mit Ihren Zielen in Einklang.",
        highlights: [
          "REST-API, Datenbankschema, Anmeldung per E-Mail und Google OAuth, responsives React-Frontend",
          "Persönliche Kalorienziele und Auswertungen zu Essenszeiten über 30-Tage-Zeiträume",
          "Lokaler USDA-Lebensmittelindex, der generische Lebensmittel vor Markenprodukten einordnet, für genauere Suche",
          "Bereit für den Launch: CSP und Sicherheits-Header, gemessene Performance, Vorschau-Deployments, Rollback-Plan",
        ],
        decisions: [
          {
            title: "Generische Lebensmittel zuerst",
            body: "Ein lokaler Index aus USDA-Daten (Foundation, SR Legacy, FNDDS) ordnet generische Lebensmittel vor Marken- und Restaurantprodukten ein, die gezielte Suche nach Marken funktioniert trotzdem.",
          },
          {
            title: "Unbekannt bleibt unbekannt",
            body: "Fehlende Werte für Ballaststoffe oder Zucker werden als unbekannt gespeichert, nicht als null, damit Summen nie genauer wirken als die Daten.",
          },
          {
            title: "Regeln statt KI",
            body: "Hinweise zu Mahlzeiten stammen aus nachvollziehbaren Regeln mit sorgfältig geprüften Formulierungen und werden nie als KI oder medizinischer Rat dargestellt.",
          },
          {
            title: "Zwei getrennte Aufgaben",
            body: "Essen erfassen und ein Lebensmittel vor dem Essen prüfen sind getrennte Abläufe, jeweils mit eigenem Einstieg und eigener Suche.",
          },
          {
            title: "Sichere Releases",
            body: "CSP und Sicherheits-Header, Vorschau-Deployments vor dem Produktivbetrieb sowie Datenbank-Backup und Rollback-Plan vor jeder Migration.",
          },
        ],
        result:
          "Im Produktivbetrieb auf kalora.vercel.app, mit 99 Punkten für Performance und 100 für SEO in Lighthouse auf der Live-Website.",
        proof: { value: "99", label: "für Performance in Lighthouse, gemessen auf der Live-Website" },
        imageAlt:
          "Kalora-Startseite: die Überschrift „Enjoy your food. Understand it. Make it fit your goals.“ neben einem Burger",
      },
    },
  },
  {
    slug: "pola",
    featured: true,
    name: "Pola",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Drizzle ORM",
      "Zod",
      "Polar",
      "Claude API",
      "Vitest",
    ],
    hosting: ["Netlify", "Neon"],
    live: "https://pola-split.netlify.app",
    source: "https://github.com/alem43/pola",
    image: pola,
    copy: {
      en: {
        kind: "Group expense splitter",
        summary:
          "One link for the whole group. Everyone adds what they paid and Pola works out who owes whom, to the cent. No app to install, no accounts.",
        role: "Solo: product, design, frontend, backend",
        idea: "Splitting costs on a trip usually means installing an app, getting everyone to sign up and hitting a daily limit. Pola runs from one link: open it, tap your name, add what you paid. A one-off Trip Pass (€2.99 per group) unlocks receipt scanning; everything else is free.",
        highlights: [
          "Equal, exact, share-based and item-by-item splits, settle-up suggestions and a full activity log",
          "Expenses in any currency, converted once at a stored rate and split in the group's base currency",
          "Receipt scanning with Claude: a photo becomes line items you assign to people, processed in memory and never stored",
          "One-time payments with Polar through signed, idempotent webhooks; paid features stay hidden until their keys are set",
          "Unit tests for rounding, splits, balances and currency, plus a smoke script that runs every edge case end to end",
        ],
        decisions: [
          {
            title: "Integer money",
            body: "Every amount is stored in minor units. Splits use largest-remainder allocation, so shares always add up to the total and balances always sum to zero. Both rules are checked in code and in tests.",
          },
          {
            title: "Convert once",
            body: "A foreign-currency expense is converted once and the converted total is split. Rates keep 12 decimals, so weak currencies like IDR and VND stay exact.",
          },
          {
            title: "Fixed currency table",
            body: "Decimal places come from an ISO 4217 table, not Intl. Browsers and Node disagree on some currencies (RSD, HUF), and server and client have to match.",
          },
          {
            title: "The link is the key",
            body: "No accounts: anyone with the link can edit, every change is logged and deletes can be undone. Group links are treated as secrets, with no referrer and noindex on group pages.",
          },
          {
            title: "Locked down",
            body: "Per-request CSP nonces, Zod validation on every input and Postgres-backed rate limits keyed by a hashed IP. Receipt scans are reserved before the AI call and refunded if it fails.",
          },
        ],
        result:
          "Live at pola-split.netlify.app, running on Netlify with a Neon Postgres database, both on free plans.",
        proof: { label: "One link for the whole group. No app to install, no accounts." },
        imageAlt:
          "Pola landing page: the headline “Split it. Settle it. Pola-pola.” beside a sample group showing who owes what",
      },
      bs: {
        kind: "Aplikacija za dijeljenje troškova u grupi",
        summary:
          "Jedan link za cijelu grupu. Svako unese šta je platio, a Pola izračuna ko kome duguje, do centa. Bez instaliranja aplikacije, bez računa.",
        role: "Samostalno: proizvod, dizajn, frontend, backend",
        idea: "Dijeljenje troškova na putovanju obično znači instalirati aplikaciju, natjerati sve da se registruju i udariti u dnevni limit. Pola radi s jednog linka: otvoriš ga, odabereš svoje ime i uneseš šta si platio. Jednokratni Trip Pass (2,99 € po grupi) otključava skeniranje računa; sve ostalo je besplatno.",
        highlights: [
          "Dijeljenje na jednake dijelove, tačne iznose, udjele ili po stavkama, prijedlozi za poravnanje i potpuna historija promjena",
          "Troškovi u bilo kojoj valuti, preračunati jednom po sačuvanom kursu i podijeljeni u osnovnoj valuti grupe",
          "Skeniranje računa uz Claude: fotografija postaje lista stavki koje dodijeliš ljudima, obrađena u memoriji i nikad sačuvana",
          "Jednokratna plaćanja preko Polara uz potpisane, idempotentne webhookove; plaćene opcije su skrivene dok se ne postave ključevi",
          "Unit testovi za zaokruživanje, dijeljenje, salda i valute, plus smoke skripta koja prolazi svaki rubni slučaj od početka do kraja",
        ],
        decisions: [
          {
            title: "Novac kao cijeli broj",
            body: "Svaki iznos se čuva u najmanjim jedinicama valute. Dijeljenje koristi metodu najvećeg ostatka, pa se dijelovi uvijek saberu u ukupan iznos, a salda uvijek daju nulu. Oba pravila se provjeravaju u kodu i u testovima.",
          },
          {
            title: "Preračun samo jednom",
            body: "Trošak u stranoj valuti preračuna se jednom i dijeli se preračunati iznos. Kursevi čuvaju 12 decimala, pa i slabe valute poput IDR i VND ostaju tačne.",
          },
          {
            title: "Fiksna tabela valuta",
            body: "Broj decimala dolazi iz ISO 4217 tabele, a ne iz Intl-a. Preglednici i Node se ne slažu za neke valute (RSD, HUF), a server i klijent moraju računati isto.",
          },
          {
            title: "Link je ključ",
            body: "Nema računa: ko ima link, može uređivati, svaka promjena se bilježi, a brisanje se može poništiti. Linkovi grupa tretiraju se kao tajna: bez referrera i s noindex na stranicama grupa.",
          },
          {
            title: "Zaključano",
            body: "CSP nonce za svaki zahtjev, Zod validacija svakog unosa i rate limiti u Postgresu po hashiranoj IP adresi. Skeniranje se rezerviše prije AI poziva i vraća ako ne uspije.",
          },
        ],
        result:
          "Dostupna na pola-split.netlify.app, na Netlifyju s Neon Postgres bazom, oboje na besplatnim planovima.",
        proof: { label: "Jedan link za cijelu grupu. Bez instalacije i bez registracije." },
        imageAlt:
          "Početna stranica Pole: naslov „Split it. Settle it. Pola-pola.“ pored primjera grupe koji pokazuje ko koliko duguje",
      },
      de: {
        kind: "App zum Aufteilen von Gruppenkosten",
        summary:
          "Ein Link für die ganze Gruppe. Alle tragen ein, was sie bezahlt haben, und Pola rechnet auf den Cent aus, wer wem was schuldet. Keine App, keine Konten.",
        role: "Allein: Produkt, Design, Frontend, Backend",
        idea: "Kosten auf einer Reise aufzuteilen heißt meist: App installieren, alle zur Registrierung überreden und an ein Tageslimit stoßen. Pola läuft über einen einzigen Link: öffnen, eigenen Namen antippen, Ausgabe eintragen. Ein einmaliger Trip Pass (2,99 € pro Gruppe) schaltet das Scannen von Belegen frei, alles andere ist kostenlos.",
        highlights: [
          "Aufteilung zu gleichen Teilen, nach Beträgen, Anteilen oder Positionen, Vorschläge zum Ausgleichen und ein vollständiges Änderungsprotokoll",
          "Ausgaben in jeder Währung, einmal zu einem gespeicherten Kurs umgerechnet und in der Basiswährung der Gruppe aufgeteilt",
          "Belegscan mit Claude: Aus einem Foto werden Positionen, die man Personen zuordnet, verarbeitet im Speicher und nie gespeichert",
          "Einmalzahlungen über Polar mit signierten, idempotenten Webhooks; bezahlte Funktionen bleiben ausgeblendet, bis ihre Schlüssel gesetzt sind",
          "Unit-Tests für Rundung, Aufteilung, Salden und Währungen sowie ein Smoke-Skript, das jeden Grenzfall durchspielt",
        ],
        decisions: [
          {
            title: "Geld als Ganzzahl",
            body: "Jeder Betrag wird in der kleinsten Währungseinheit gespeichert. Aufgeteilt wird nach dem Verfahren der größten Reste, damit die Anteile immer die Summe ergeben und die Salden immer null. Beide Regeln werden im Code und in Tests geprüft.",
          },
          {
            title: "Einmal umrechnen",
            body: "Eine Ausgabe in Fremdwährung wird einmal umgerechnet, aufgeteilt wird der umgerechnete Betrag. Kurse haben 12 Nachkommastellen, damit auch schwache Währungen wie IDR und VND exakt bleiben.",
          },
          {
            title: "Feste Währungstabelle",
            body: "Die Nachkommastellen stammen aus einer ISO-4217-Tabelle statt aus Intl. Browser und Node sind sich bei manchen Währungen (RSD, HUF) uneinig, Server und Client müssen aber gleich rechnen.",
          },
          {
            title: "Der Link ist der Schlüssel",
            body: "Keine Konten: Wer den Link hat, kann bearbeiten, jede Änderung wird protokolliert und Löschungen lassen sich rückgängig machen. Gruppenlinks gelten als geheim, mit no-referrer und noindex auf Gruppenseiten.",
          },
          {
            title: "Abgesichert",
            body: "CSP-Nonces pro Anfrage, Zod-Validierung jeder Eingabe und Rate-Limits in Postgres auf Basis einer gehashten IP. Belegscans werden vor dem KI-Aufruf reserviert und bei einem Fehler zurückgebucht.",
          },
        ],
        result:
          "Online auf pola-split.netlify.app, betrieben auf Netlify mit einer Neon-Postgres-Datenbank, beides im kostenlosen Tarif.",
        proof: { label: "Ein Link für die ganze Gruppe. Keine App, keine Konten." },
        imageAlt:
          "Pola-Startseite: die Überschrift „Split it. Settle it. Pola-pola.“ neben einer Beispielgruppe, die zeigt, wer wem was schuldet",
      },
    },
  },
  {
    slug: "geotagger",
    featured: true,
    name: "Geotagger",
    stack: ["React", "TypeScript", "Tailwind CSS", "Leaflet", "Hono", "Drizzle ORM", "Turso"],
    hosting: ["Vercel", "Render"],
    live: "https://geotagger-omega.vercel.app",
    source: "https://github.com/alem43/geotagger",
    image: geotagger,
    lighthouse: { performance: 91, accessibility: 98, bestPractices: 96, seo: 92, source: "live" },
    copy: {
      en: {
        kind: "Location-guessing web game",
        summary:
          "Players pin a place on a map and get a real street-level photo of it. Others guess where it was taken and see how far off they were.",
        role: "Frontend and backend, built from a supplied design",
        idea: "A geography game where every round is a real street-level photo of a place another player picked. You pin where you think it was taken and see how far off you were.",
        highlights: [
          "Accounts with password reset by email, map-based challenges using Mapillary street-level photos, and distance scoring",
          "React frontend and Hono API on Drizzle ORM with Turso",
          "Built pixel-perfect from a supplied design",
        ],
        decisions: [
          {
            title: "Pixel-perfect",
            body: "Built against the design with an overlay tool, so spacing and type match it exactly.",
          },
          {
            title: "Separate frontend and API",
            body: "The React app on Vercel talks to a Hono API on Render, with data in Turso through Drizzle ORM.",
          },
          {
            title: "Answers stay on the server",
            body: "A location's coordinates are only sent after a guess, the distance is calculated on the server, and each player gets one guess per place, so scores can't be faked or farmed.",
          },
        ],
        result:
          "Live at geotagger-omega.vercel.app, with Lighthouse scores of 91 for performance, 98 for accessibility, 96 for best practices and 92 for SEO.",
        proof: { label: "See a real street photo, then pin where it was taken." },
        imageAlt:
          "Geotagger landing page with the headline “Explore the world with Geotagger!” over a world map",
      },
      bs: {
        kind: "Web igra pogađanja lokacija",
        summary:
          "Igrači označe mjesto na mapi i dobiju pravu uličnu fotografiju tog mjesta. Drugi pogađaju gdje je snimljena i vide koliko su promašili.",
        role: "Frontend i backend, prema zadanom dizajnu",
        idea: "Geografska igra u kojoj je svaka runda prava ulična fotografija mjesta koje je odabrao drugi igrač. Označiš gdje misliš da je snimljena i vidiš koliko si promašio.",
        highlights: [
          "Nalozi s resetovanjem lozinke putem emaila, izazovi na mapi s uličnim fotografijama iz Mapillaryja i bodovanje po udaljenosti",
          "React frontend i Hono API na Drizzle ORM-u s Tursom",
          "Napravljena do piksela prema zadanom dizajnu",
        ],
        decisions: [
          {
            title: "Do piksela",
            body: "Rađena uz overlay alat preko dizajna, da razmaci i tipografija budu identični.",
          },
          {
            title: "Odvojeni frontend i API",
            body: "React aplikacija na Vercelu komunicira s Hono API-jem na Renderu, a podaci su u Tursu preko Drizzle ORM-a.",
          },
          {
            title: "Odgovori ostaju na serveru",
            body: "Koordinate mjesta šalju se tek nakon pogađanja, udaljenost se računa na serveru, a svaki igrač ima jedan pokušaj po mjestu, pa se rezultati ne mogu lažirati ni nabijati.",
          },
        ],
        result:
          "Dostupna na geotagger-omega.vercel.app, s Lighthouse ocjenama 91 za performanse, 98 za pristupačnost, 96 za najbolje prakse i 92 za SEO.",
        proof: { label: "Pogledaj pravu uličnu fotografiju i označi gdje je snimljena." },
        imageAlt:
          "Početna stranica Geotaggera s naslovom „Explore the world with Geotagger!“ preko mape svijeta",
      },
      de: {
        kind: "Webspiel zum Erraten von Orten",
        summary:
          "Spieler markieren einen Ort auf der Karte und erhalten ein echtes Straßenfoto davon. Andere erraten, wo es aufgenommen wurde, und sehen, wie weit sie danebenlagen.",
        role: "Frontend und Backend, nach einem vorgegebenen Design",
        idea: "Ein Geografiespiel, bei dem jede Runde ein echtes Straßenfoto eines Ortes ist, den ein anderer Spieler ausgewählt hat. Sie markieren, wo es Ihrer Meinung nach aufgenommen wurde, und sehen, wie weit Sie danebenlagen.",
        highlights: [
          "Konten mit Passwort-Reset per E-Mail, Aufgaben auf der Karte mit Straßenfotos von Mapillary und Punkte nach Entfernung",
          "React-Frontend und Hono-API auf Drizzle ORM mit Turso",
          "Pixelgenau nach einem vorgegebenen Design umgesetzt",
        ],
        decisions: [
          {
            title: "Pixelgenau",
            body: "Mit einem Overlay-Tool direkt am Design gebaut, damit Abstände und Typografie exakt übereinstimmen.",
          },
          {
            title: "Getrenntes Frontend und API",
            body: "Die React-App auf Vercel spricht mit einer Hono-API auf Render, die Daten liegen über Drizzle ORM in Turso.",
          },
          {
            title: "Antworten bleiben auf dem Server",
            body: "Die Koordinaten eines Ortes werden erst nach dem Raten gesendet, die Entfernung wird auf dem Server berechnet, und jeder Spieler hat einen Versuch pro Ort, damit sich Ergebnisse weder fälschen noch sammeln lassen.",
          },
        ],
        result:
          "Online auf geotagger-omega.vercel.app, mit Lighthouse-Werten von 91 für Performance, 98 für Barrierefreiheit, 96 für Best Practices und 92 für SEO.",
        proof: { label: "Echtes Straßenfoto ansehen und den Aufnahmeort markieren." },
        imageAlt:
          "Geotagger-Startseite mit der Überschrift „Explore the world with Geotagger!“ über einer Weltkarte",
      },
    },
  },
  {
    slug: "hunch",
    featured: true,
    name: "Hunch",
    onCv: false,
    stack: ["React", "TypeScript", "Vite", "CSS"],
    hosting: ["Vercel"],
    live: "https://hunch-rho-puce.vercel.app",
    source: "https://github.com/alem43/hunch",
    image: hunch,
    copy: {
      en: {
        kind: "Daily estimation game",
        summary:
          "Instead of one exact answer, you drag two handles to bet on a range. The tighter the range, the more you score, but a miss scores nothing.",
        role: "Concept, design and development",
        idea: "Most trivia games only ask whether you know the answer. Hunch asks how sure you are: every question is a bet on a range, and over time the game shows whether your confident guesses actually land.",
        highlights: [
          "Daily, endless, speed, duel and topic-pack modes, with streaks and Wordle-style shareable results",
          "Thousands of questions generated from open datasets and hand-checked facts, in one 44 KB file",
          "Keyboard play, dark mode, reduced motion, and no backend or accounts",
        ],
        decisions: [
          {
            title: "Same questions on every device",
            body: "A seeded random generator picks the Daily and Duel questions, so everyone plays the same seven without a server.",
          },
          {
            title: "Logarithmic scoring",
            body: "Large numbers sit on a log scale, so being off by 2× costs the same at 1,000 km as at 10,000 km.",
          },
          {
            title: "Answers can't be read off the slider",
            body: "Each slider is placed so the answer lands anywhere between 12% and 88% of its length, and the untouched default range scores about one point.",
          },
        ],
        result:
          "Live at hunch-rho-puce.vercel.app as a static site, with unit tests for the scoring and question generation.",
        proof: { label: "Bet on a range. The tighter it is, the more you score." },
        imageAlt:
          "Hunch home screen: a cream panel with the Hunch wordmark beside a blue panel reading “Guess a range, not a number.” and the game modes",
      },
      bs: {
        kind: "Dnevna igra procjene",
        summary:
          "Umjesto jednog tačnog odgovora, povlačiš dvije ručice i kladiš se na raspon. Što je raspon uži, više bodova, ali promašaj ne donosi ništa.",
        role: "Ideja, dizajn i razvoj",
        idea: "Većina kviz igara pita samo znaš li odgovor. Hunch pita koliko si siguran: svako pitanje je opklada na raspon, a igra s vremenom pokaže pogađaš li kad si siguran.",
        highlights: [
          "Dnevni, beskonačni, brzi, duel i tematski načini igre, s nizovima dana i rezultatima za dijeljenje u stilu Wordlea",
          "Hiljade pitanja iz otvorenih skupova podataka i ručno provjerenih činjenica, u jednom fajlu od 44 KB",
          "Igranje tastaturom, tamni način, smanjena animacija, bez backenda i bez naloga",
        ],
        decisions: [
          {
            title: "Ista pitanja na svakom uređaju",
            body: "Generator slučajnih brojeva sa sjemenom bira pitanja za dnevnu igru i duel, pa svi igraju istih sedam bez servera.",
          },
          {
            title: "Logaritamsko bodovanje",
            body: "Veliki brojevi su na logaritamskoj skali, pa greška od 2× košta isto na 1.000 km kao i na 10.000 km.",
          },
          {
            title: "Odgovor se ne vidi sa skale",
            body: "Svaka skala je postavljena tako da odgovor padne bilo gdje između 12% i 88% njene dužine, a netaknuti početni raspon donosi oko jedan bod.",
          },
        ],
        result:
          "Dostupna na hunch-rho-puce.vercel.app kao statična stranica, s unit testovima za bodovanje i generisanje pitanja.",
        proof: { label: "Kladi se na raspon. Što je uži, to više bodova." },
        imageAlt:
          "Početni ekran Hunch: krem panel s logotipom Hunch pored plavog panela s natpisom „Guess a range, not a number.“ i načinima igre",
      },
      de: {
        kind: "Tägliches Schätzspiel",
        summary:
          "Statt einer exakten Antwort ziehen Sie zwei Regler und setzen auf einen Bereich. Je enger der Bereich, desto mehr Punkte, aber ein Fehlschlag bringt nichts.",
        role: "Konzept, Design und Entwicklung",
        idea: "Die meisten Quizspiele fragen nur, ob Sie die Antwort wissen. Hunch fragt, wie sicher Sie sind: Jede Frage ist eine Wette auf einen Bereich, und mit der Zeit zeigt das Spiel, ob Ihre sicheren Tipps auch treffen.",
        highlights: [
          "Tages-, Endlos-, Schnell-, Duell- und Themenmodus, mit Serien und teilbaren Ergebnissen im Wordle-Stil",
          "Tausende Fragen aus offenen Datensätzen und handgeprüften Fakten, in einer 44 KB großen Datei",
          "Tastatursteuerung, Dark Mode, reduzierte Bewegung, ohne Backend und ohne Konten",
        ],
        decisions: [
          {
            title: "Gleiche Fragen auf jedem Gerät",
            body: "Ein Zufallsgenerator mit festem Startwert wählt die Tages- und Duellfragen, sodass alle dieselben sieben spielen, ganz ohne Server.",
          },
          {
            title: "Logarithmische Wertung",
            body: "Große Zahlen liegen auf einer logarithmischen Skala, daher kostet eine Abweichung um den Faktor 2 bei 1.000 km genauso viel wie bei 10.000 km.",
          },
          {
            title: "Die Antwort steht nicht auf der Skala",
            body: "Jede Skala ist so gelegt, dass die Antwort irgendwo zwischen 12 % und 88 % ihrer Länge liegt, und der unveränderte Startbereich bringt etwa einen Punkt.",
          },
        ],
        result:
          "Online auf hunch-rho-puce.vercel.app als statische Website, mit Unit-Tests für Wertung und Fragengenerierung.",
        proof: { label: "Auf einen Bereich setzen. Je enger, desto mehr Punkte." },
        imageAlt:
          "Hunch-Startbildschirm: ein cremefarbenes Feld mit dem Hunch-Schriftzug neben einem blauen Feld mit „Guess a range, not a number.“ und den Spielmodi",
      },
    },
  },
  {
    slug: "furniro",
    name: "Furniro",
    onCv: false,
    stack: ["HTML", "SCSS", "JavaScript"],
    live: "https://furniro2-eight.vercel.app",
    image: furniro,
    lighthouse: { performance: 94, accessibility: 100, bestPractices: 100, seo: 100, source: "local" },
    copy: {
      en: {
        kind: "Practice build · furniture store front-end",
        summary: "Hand-coded in SCSS from a Figma design, responsive down to small phones.",
        role: "Practice project, from a Figma Community design",
        idea: "A furniture store front-end, coded by hand to practise turning a detailed Figma design into clean, responsive SCSS.",
        highlights: [
          "Hand-written HTML and SCSS, no framework",
          "Responsive layouts down to small phones",
          "Optimized images and semantic HTML",
        ],
        decisions: [],
        result:
          "Lighthouse on the local build: 94 for performance and 100 for accessibility, best practices and SEO.",
        imageAlt: "Furniro home page with a “Discover Our New Collection” banner",
      },
      bs: {
        kind: "Vježbovni projekat · frontend web trgovine namještaja",
        summary: "Ručno napisan u SCSS-u prema Figma dizajnu, responzivan sve do malih telefona.",
        role: "Vježbovni projekat, prema dizajnu iz Figma Communityja",
        idea: "Frontend trgovine namještaja, ručno kodiran kako bih vježbao pretvaranje detaljnog Figma dizajna u čist, responzivan SCSS.",
        highlights: [
          "Ručno pisan HTML i SCSS, bez frameworka",
          "Responzivni rasporedi sve do malih telefona",
          "Optimizovane slike i semantički HTML",
        ],
        decisions: [],
        result:
          "Lighthouse na lokalnom buildu: 94 za performanse i 100 za pristupačnost, najbolje prakse i SEO.",
        imageAlt: "Početna stranica Furnira s banerom „Discover Our New Collection“",
      },
      de: {
        kind: "Übungsprojekt · Frontend für einen Möbel-Onlineshop",
        summary:
          "Von Hand in SCSS nach einem Figma-Design geschrieben, responsiv bis zu kleinen Smartphones.",
        role: "Übungsprojekt nach einem Design aus der Figma Community",
        idea: "Das Frontend eines Möbelshops, von Hand programmiert, um zu üben, ein detailliertes Figma-Design in sauberes, responsives SCSS zu übersetzen.",
        highlights: [
          "Handgeschriebenes HTML und SCSS, ohne Framework",
          "Responsive Layouts bis zu kleinen Smartphones",
          "Optimierte Bilder und semantisches HTML",
        ],
        decisions: [],
        result:
          "Lighthouse im lokalen Build: 94 für Performance und 100 für Barrierefreiheit, Best Practices und SEO.",
        imageAlt: "Furniro-Startseite mit einem Banner „Discover Our New Collection“",
      },
    },
  },
  {
    slug: "fillwright",
    name: "Fillwright",
    stack: ["TypeScript", "Manifest V3", "Playwright", "esbuild", "Faker", "HTML", "CSS"],
    hosting: ["Vercel"],
    live: "https://fillwright.vercel.app",
    source: "https://github.com/alem43/fillwright",
    image: fillwright,
    copy: {
      en: {
        kind: "Form-filling browser extension",
        summary:
          "A Chromium extension that fills sign-ups, checkouts and applications with your saved details in one click. Everything stays in the browser: no account, no servers.",
        role: "Solo: product, design, extension, landing page",
        idea: "Browser autofill guesses one field at a time and often gets the format wrong. Fillwright reads the whole form and fills it in one go, in the shape each field expects. On install you pick who you are; a Developer / QA mode adds realistic test data and edge cases.",
        highlights: [
          "Field detection through shadow DOM and frames, with rules for forms in eight languages",
          "Values reshaped per field: phone numbers, date formats, and country, title and gender dropdowns",
          "Framework-safe filling on React, Vue and Angular sites, with a preview, undo and keyboard shortcuts",
          "Developer / QA mode: consistent fake people from 23 countries, 7 edge-case sets, per-site presets and an inspect overlay",
          "147 end-to-end checks running in real Chrome with Playwright",
          "Landing page with a live demo that runs the real fill engine, plus a launch waitlist",
        ],
        decisions: [
          {
            title: "Hands off risky fields",
            body: "Passwords, card numbers, consent checkboxes, CAPTCHAs and one-time codes are always skipped. Agreeing to terms stays the user's job.",
          },
          {
            title: "No scary install prompt",
            body: "It installs with activeTab, scripting, storage and contextMenus only, so there is no “read all your data on all sites” warning. Cross-site frames use an optional permission requested from Settings.",
          },
          {
            title: "Native setters",
            body: "Values go through the input's native setter followed by input, change and blur events, so React and Vue state updates as if a person had typed.",
          },
          {
            title: "Copy what stuck",
            body: "Confirmation fields copy the value the first field actually kept, so a maxlength cut never causes a mismatch.",
          },
          {
            title: "Safe test data",
            body: "Test emails use example.com, which never delivers, and real details are never used in test mode.",
          },
        ],
        result:
          "Built, tested and packaged for the Chrome Web Store. The landing page and live demo are online at fillwright.vercel.app; the store release is pending.",
        imageAlt:
          "Fillwright landing page: the headline “Type your details once. Fill every form.” above a sign-up form filled in one click",
      },
      bs: {
        kind: "Ekstenzija za popunjavanje formi",
        summary:
          "Ekstenzija za Chromium preglednike koja jednim klikom popuni registracije, narudžbe i prijave tvojim sačuvanim podacima. Sve ostaje u pregledniku: bez računa, bez servera.",
        role: "Samostalno: proizvod, dizajn, ekstenzija, landing stranica",
        idea: "Autofill u pregledniku pogađa polje po polje i često promaši format. Fillwright pročita cijelu formu i popuni je odjednom, u obliku koji svako polje očekuje. Pri instalaciji odabereš ko si; Developer / QA način dodaje realne testne podatke i rubne slučajeve.",
        highlights: [
          "Prepoznavanje polja kroz shadow DOM i frameove, s pravilima za forme na osam jezika",
          "Vrijednosti prilagođene polju: brojevi telefona, formati datuma te padajući meniji za državu, titulu i spol",
          "Popunjavanje koje radi na React, Vue i Angular stranicama, s pregledom, poništavanjem i prečicama na tastaturi",
          "Developer / QA način: dosljedne lažne osobe iz 23 države, 7 setova rubnih slučajeva, postavke po stranici i inspect prikaz",
          "147 end-to-end provjera u pravom Chromeu uz Playwright",
          "Landing stranica s demom koji koristi pravi engine za popunjavanje, plus lista čekanja za objavu",
        ],
        decisions: [
          {
            title: "Rizična polja se ne diraju",
            body: "Lozinke, brojevi kartica, checkboxovi za saglasnost, CAPTCHA i jednokratni kodovi se uvijek preskaču. Prihvatanje uslova ostaje na korisniku.",
          },
          {
            title: "Bez zastrašujućeg upozorenja",
            body: "Instalira se samo uz activeTab, scripting, storage i contextMenus, pa nema upozorenja da čita sve podatke na svim stranicama. Frameovi s drugih domena koriste opcionalnu dozvolu iz postavki.",
          },
          {
            title: "Nativni setteri",
            body: "Vrijednosti idu kroz nativni setter polja, a zatim kroz input, change i blur evente, pa se stanje u Reactu i Vueu ažurira kao da je osoba kucala.",
          },
          {
            title: "Kopira ono što je ostalo",
            body: "Polja za potvrdu kopiraju vrijednost koju je prvo polje stvarno zadržalo, pa maxlength rezanje nikad ne pravi neslaganje.",
          },
          {
            title: "Sigurni testni podaci",
            body: "Testni emailovi koriste example.com, koji nikad ne isporučuje poštu, a pravi podaci se nikad ne koriste u testnom načinu.",
          },
        ],
        result:
          "Napravljena, testirana i spakovana za Chrome Web Store. Landing stranica i demo su na fillwright.vercel.app; objava u storeu je na čekanju.",
        imageAlt:
          "Landing stranica Fillwrighta: naslov „Type your details once. Fill every form.“ iznad forme za registraciju popunjene jednim klikom",
      },
      de: {
        kind: "Browser-Erweiterung zum Ausfüllen von Formularen",
        summary:
          "Eine Chromium-Erweiterung, die Registrierungen, Bestellungen und Bewerbungen mit einem Klick mit Ihren gespeicherten Daten ausfüllt. Alles bleibt im Browser: kein Konto, keine Server.",
        role: "Allein: Produkt, Design, Erweiterung, Landingpage",
        idea: "Das Autofill des Browsers rät Feld für Feld und trifft oft das Format nicht. Fillwright liest das ganze Formular und füllt es in einem Schritt aus, in der Form, die jedes Feld erwartet. Bei der Installation wählt man, wer man ist; ein Developer-/QA-Modus liefert realistische Testdaten und Grenzfälle.",
        highlights: [
          "Felderkennung durch Shadow DOM und Frames, mit Regeln für Formulare in acht Sprachen",
          "Werte passend zum Feld: Telefonnummern, Datumsformate sowie Auswahllisten für Land, Anrede und Geschlecht",
          "Framework-sicheres Ausfüllen auf React-, Vue- und Angular-Seiten, mit Vorschau, Rückgängig und Tastenkürzeln",
          "Developer-/QA-Modus: konsistente Testpersonen aus 23 Ländern, 7 Sets an Grenzfällen, Vorgaben pro Website und ein Inspect-Overlay",
          "147 End-to-End-Prüfungen in echtem Chrome mit Playwright",
          "Landingpage mit einer Live-Demo, die die echte Ausfüll-Engine nutzt, plus Warteliste für den Launch",
        ],
        decisions: [
          {
            title: "Finger weg von heiklen Feldern",
            body: "Passwörter, Kartennummern, Einwilligungs-Checkboxen, CAPTCHAs und Einmalcodes werden immer übersprungen. Zustimmen bleibt Sache der Nutzer.",
          },
          {
            title: "Keine beängstigende Warnung",
            body: "Die Installation braucht nur activeTab, scripting, storage und contextMenus, daher erscheint keine Warnung, dass alle Daten auf allen Websites gelesen werden. Frames anderer Domains nutzen eine optionale Berechtigung aus den Einstellungen.",
          },
          {
            title: "Native Setter",
            body: "Werte laufen über den nativen Setter des Feldes, gefolgt von input-, change- und blur-Events, damit sich der Zustand in React und Vue so aktualisiert, als hätte eine Person getippt.",
          },
          {
            title: "Kopieren, was ankam",
            body: "Bestätigungsfelder übernehmen den Wert, den das erste Feld tatsächlich behalten hat, damit ein Kürzen durch maxlength nie zu einer Abweichung führt.",
          },
          {
            title: "Sichere Testdaten",
            body: "Test-E-Mails nutzen example.com, wo nie etwas zugestellt wird, und echte Daten werden im Testmodus nie verwendet.",
          },
        ],
        result:
          "Entwickelt, getestet und für den Chrome Web Store verpackt. Landingpage und Live-Demo sind auf fillwright.vercel.app online, die Veröffentlichung im Store steht noch aus.",
        imageAlt:
          "Fillwright-Landingpage: die Überschrift „Type your details once. Fill every form.“ über einem mit einem Klick ausgefüllten Registrierungsformular",
      },
    },
  },
  {
    slug: "mntn",
    name: "MNTN",
    onCv: false,
    stack: ["HTML", "CSS"],
    live: "https://mntn-woad-three.vercel.app",
    image: mntn,
    lighthouse: { performance: 92, accessibility: 96, bestPractices: 100, seo: 100, source: "local" },
    copy: {
      en: {
        kind: "Practice build · hiking guide landing page",
        summary: "Plain CSS from a Figma design, with optimized assets and semantic HTML.",
        role: "Practice project, from a Figma Community design",
        idea: "A hiking guide landing page written in plain CSS, to keep layout fundamentals sharp without a framework or preprocessor.",
        highlights: [
          "Plain HTML and CSS, no framework or preprocessor",
          "Responsive layout from a Figma design",
          "Optimized assets and semantic HTML",
        ],
        decisions: [],
        result:
          "Lighthouse on the local build: 92 for performance, 96 for accessibility, 100 for best practices and 100 for SEO.",
        imageAlt: "MNTN landing page: “Be Prepared For The Mountains And Beyond!” over a mountain range",
      },
      bs: {
        kind: "Vježbovni projekat · landing stranica vodiča za planinarenje",
        summary: "Čisti CSS prema Figma dizajnu, s optimizovanim resursima i semantičkim HTML-om.",
        role: "Vježbovni projekat, prema dizajnu iz Figma Communityja",
        idea: "Landing stranica vodiča za planinarenje napisana u čistom CSS-u, da osnove rasporeda ostanu oštre bez frameworka i preprocesora.",
        highlights: [
          "Čisti HTML i CSS, bez frameworka i preprocesora",
          "Responzivan raspored prema Figma dizajnu",
          "Optimizovani resursi i semantički HTML",
        ],
        decisions: [],
        result:
          "Lighthouse na lokalnom buildu: 92 za performanse, 96 za pristupačnost, 100 za najbolje prakse i 100 za SEO.",
        imageAlt: "Landing stranica MNTN: „Be Prepared For The Mountains And Beyond!“ preko planinskog lanca",
      },
      de: {
        kind: "Übungsprojekt · Landingpage für einen Wanderführer",
        summary: "Reines CSS nach einem Figma-Design, mit optimierten Assets und semantischem HTML.",
        role: "Übungsprojekt nach einem Design aus der Figma Community",
        idea: "Eine Landingpage für einen Wanderführer in reinem CSS, um die Grundlagen von Layouts ohne Framework oder Präprozessor zu trainieren.",
        highlights: [
          "Reines HTML und CSS, ohne Framework oder Präprozessor",
          "Responsives Layout nach einem Figma-Design",
          "Optimierte Assets und semantisches HTML",
        ],
        decisions: [],
        result:
          "Lighthouse im lokalen Build: 92 für Performance, 96 für Barrierefreiheit, 100 für Best Practices und 100 für SEO.",
        imageAlt: "MNTN-Landingpage: „Be Prepared For The Mountains And Beyond!“ über einer Bergkette",
      },
    },
  },
];
