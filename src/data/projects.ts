import type { ImageMetadata } from "astro";
import type { Lang } from "../i18n/ui";
import kalora from "../assets/projects/kalora.webp";
import geotagger from "../assets/projects/geotagger.webp";
import furniro from "../assets/projects/furniro.webp";
import mntn from "../assets/projects/mntn.webp";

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
}

export interface Project {
  slug: string;
  name: string;
  stack: string[];
  hosting?: string[];
  live: string;
  source?: string;
  image: ImageMetadata;
  lighthouse: Lighthouse;
  copy: Record<Lang, ProjectCopy>;
}

export const projects: Project[] = [
  {
    slug: "kalora",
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
        idea: "Most calorie trackers treat food as something to restrict. Kalora takes the opposite stance: enjoy the food you love, understand portions and intake, and make it fit your goals.",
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
        imageAlt:
          "Kalora-Startseite: die Überschrift „Enjoy your food. Understand it. Make it fit your goals.“ neben einem Burger",
      },
    },
  },
  {
    slug: "geotagger",
    name: "Geotagger",
    stack: ["React", "TypeScript", "Tailwind CSS", "Hono", "Drizzle ORM", "Turso"],
    hosting: ["Vercel", "Render"],
    live: "https://geotagger-omega.vercel.app",
    source: "https://github.com/alem43/geotagger",
    image: geotagger,
    lighthouse: { performance: 91, accessibility: 98, bestPractices: 96, seo: 92, source: "live" },
    copy: {
      en: {
        kind: "Location-guessing web game",
        summary:
          "Players post a photo and pin where it was taken. Others guess the spot on a map and see how far off they were.",
        role: "Frontend and backend, built from a supplied design",
        idea: "A geography game where every round is a real photo posted by another player. You pin where you think it was taken and see how far off you were.",
        highlights: [
          "Registration and login, photo uploads and map-based guessing with distance scoring",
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
        ],
        result:
          "Live at geotagger-omega.vercel.app, with Lighthouse scores of 91 for performance, 98 for accessibility, 96 for best practices and 92 for SEO.",
        imageAlt:
          "Geotagger landing page with the headline “Explore the world with Geotagger!” over a world map",
      },
      bs: {
        kind: "Web igra pogađanja lokacija",
        summary:
          "Igrači objave fotografiju i označe gdje je snimljena. Drugi pogađaju mjesto na mapi i vide koliko su promašili.",
        role: "Frontend i backend, prema zadanom dizajnu",
        idea: "Geografska igra u kojoj je svaka runda prava fotografija koju je objavio drugi igrač. Označiš gdje misliš da je snimljena i vidiš koliko si promašio.",
        highlights: [
          "Registracija i prijava, upload fotografija i pogađanje na mapi s bodovanjem po udaljenosti",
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
        ],
        result:
          "Dostupna na geotagger-omega.vercel.app, s Lighthouse ocjenama 91 za performanse, 98 za pristupačnost, 96 za najbolje prakse i 92 za SEO.",
        imageAlt:
          "Početna stranica Geotaggera s naslovom „Explore the world with Geotagger!“ preko mape svijeta",
      },
      de: {
        kind: "Webspiel zum Erraten von Orten",
        summary:
          "Spieler laden ein Foto hoch und markieren, wo es aufgenommen wurde. Andere erraten den Ort auf einer Karte und sehen, wie weit sie danebenlagen.",
        role: "Frontend und Backend, nach einem vorgegebenen Design",
        idea: "Ein Geografiespiel, bei dem jede Runde ein echtes Foto eines anderen Spielers ist. Sie markieren, wo es Ihrer Meinung nach aufgenommen wurde, und sehen, wie weit Sie danebenlagen.",
        highlights: [
          "Registrierung und Anmeldung, Foto-Uploads und Raten auf der Karte mit Punkten nach Entfernung",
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
        ],
        result:
          "Online auf geotagger-omega.vercel.app, mit Lighthouse-Werten von 91 für Performance, 98 für Barrierefreiheit, 96 für Best Practices und 92 für SEO.",
        imageAlt:
          "Geotagger-Startseite mit der Überschrift „Explore the world with Geotagger!“ über einer Weltkarte",
      },
    },
  },
  {
    slug: "furniro",
    name: "Furniro",
    stack: ["HTML", "SCSS", "JavaScript"],
    live: "https://furniro2-eight.vercel.app",
    image: furniro,
    lighthouse: { performance: 94, accessibility: 100, bestPractices: 100, seo: 100, source: "local" },
    copy: {
      en: {
        kind: "Furniture e-commerce front-end",
        summary: "Hand-coded in SCSS from a Figma design, responsive down to small phones.",
        role: "Front-end from a Figma design",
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
        kind: "Frontend web trgovine namještaja",
        summary: "Ručno napisan u SCSS-u prema Figma dizajnu, responzivan sve do malih telefona.",
        role: "Frontend prema Figma dizajnu",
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
        kind: "Frontend für einen Möbel-Onlineshop",
        summary:
          "Von Hand in SCSS nach einem Figma-Design geschrieben, responsiv bis zu kleinen Smartphones.",
        role: "Frontend nach einem Figma-Design",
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
    slug: "mntn",
    name: "MNTN",
    stack: ["HTML", "CSS"],
    live: "https://mntn-woad-three.vercel.app",
    image: mntn,
    lighthouse: { performance: 92, accessibility: 96, bestPractices: 100, seo: 100, source: "local" },
    copy: {
      en: {
        kind: "Hiking guide landing page",
        summary: "Plain CSS from a Figma design, with optimized assets and semantic HTML.",
        role: "Front-end from a Figma design",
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
        kind: "Landing stranica vodiča za planinarenje",
        summary: "Čisti CSS prema Figma dizajnu, s optimizovanim resursima i semantičkim HTML-om.",
        role: "Frontend prema Figma dizajnu",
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
        kind: "Landingpage für einen Wanderführer",
        summary: "Reines CSS nach einem Figma-Design, mit optimierten Assets und semantischem HTML.",
        role: "Frontend nach einem Figma-Design",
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
