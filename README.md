<div align="center">

# Alem Begunić — Portfolio

**Full-stack web developer. Fast, accessible, search-ready websites and web apps.**

[![Astro](https://img.shields.io/badge/Astro-7-17191e?logo=astro&logoColor=ff5d01)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-strictest-17191e?logo=typescript&logoColor=3178c6)](https://www.typescriptlang.org)
[![Lighthouse desktop](https://img.shields.io/badge/Lighthouse_desktop-100_%C2%B7_100_%C2%B7_100_%C2%B7_100-17191e?logo=lighthouse&logoColor=f44b21)](#lighthouse)

[**Live site**](https://alem-begunic-portfolio.vercel.app) · [**CV**](https://alem-begunic-portfolio.vercel.app/cv) · [**Upwork**](https://www.upwork.com/freelancers/~01abb632abe0959be4) · [**LinkedIn**](https://www.linkedin.com/in/alembeguni%C4%87-92024a403) · [**Email**](mailto:begunicalem6@gmail.com)

English · [Bosanski](https://alem-begunic-portfolio.vercel.app/bs) · [Deutsch](https://alem-begunic-portfolio.vercel.app/de)

<br>

<a href="https://alem-begunic-portfolio.vercel.app"><img src="docs/home.webp" alt="Portfolio home page in the dark theme, with the name Alem Begunić set large in Bodoni" width="820"></a>

</div>

---

## What's on the site

| Page                                                                     | What it is                                                                                  |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| [Home](https://alem-begunic-portfolio.vercel.app)                        | Intro, key numbers, project index, services with fixed offers, about, client quote, contact |
| [Case studies](https://alem-begunic-portfolio.vercel.app/work/kalora)    | One page per project: the idea, what I built, decisions, Lighthouse results                 |
| [CV](https://alem-begunic-portfolio.vercel.app/cv)                       | One-page CV built from the same data as the site; prints to a clean A4 PDF                  |
| [Performance check](https://alem-begunic-portfolio.vercel.app/audit)     | Free tool: paste any URL, get Lighthouse scores, key metrics and the top fixes              |
| [Accessibility](https://alem-begunic-portfolio.vercel.app/accessibility) | Accessibility statement: standard, what's in place, how it's tested                         |
| [404](https://alem-begunic-portfolio.vercel.app/lost)                    | A small game: guess the country from its outline                                            |

Every page except the 404 exists in **English**, **Bosnian** (`/bs`) and **German** (`/de`).

<table>
  <tr>
    <td width="68%"><img src="docs/case-study.webp" alt="Kalora case study page with role, stack, hosting and links"></td>
    <td width="32%"><img src="docs/mobile.webp" alt="German home page on a phone in the light theme"></td>
  </tr>
</table>

## Featured projects

| Project                                                  | What it is                        | Stack                                           |
| -------------------------------------------------------- | --------------------------------- | ----------------------------------------------- |
| [Kalora](https://kalora.vercel.app)                      | Full-stack nutrition tracking app | React, TanStack Start, Hono, Drizzle ORM, Turso |
| [Pola](https://pola-split.netlify.app)                   | Group expense splitter            | Next.js, PostgreSQL, Drizzle ORM, Zod, Polar    |
| [Fillwright](https://fillwright.vercel.app) (pre-launch) | Form-filling browser extension    | TypeScript, Chrome Manifest V3, Playwright      |
| [Geotagger](https://geotagger-omega.vercel.app)          | Location-guessing web game        | React, Hono, Drizzle ORM, Turso                 |
| [Hunch](https://hunch-rho-puce.vercel.app)               | Daily estimation game             | React, TypeScript, Vite                         |
| [Furniro](https://furniro2-eight.vercel.app)             | Practice build: furniture store   | HTML, SCSS, JavaScript                          |
| [MNTN](https://mntn-woad-three.vercel.app)               | Practice build: hiking landing    | HTML, CSS                                       |

## Lighthouse

Measured on the production build with Lighthouse 12. Every push runs [Lighthouse CI](lighthouserc.json) and fails the build if a score drops below the thresholds.

| Page              | Performance (mobile / desktop) | Accessibility | Best practices | SEO |
| ----------------- | :----------------------------: | :-----------: | :------------: | :-: |
| Home              |            97 / 100            |      100      |      100       | 100 |
| Case study        |           100 / 100            |      100      |      100       | 100 |
| CV                |           100 / 100            |      100      |      100       | 100 |
| Performance check |            99 / 100            |      100      |      100       | 100 |

## How it's built

**Rendering and speed**

- Static HTML from Astro: every page is readable before any JavaScript runs.
- The main script is about 4 kB gzipped. Smooth scrolling and the WebGL particle field load separately and only on desktop; the particles start on the first mouse movement.
- Self-hosted variable fonts with preloads and metric-matched fallbacks, AVIF/WebP responsive images, inlined critical CSS, immutable caching for hashed assets.

**Motion**

- Short intro on the first visit from outside the site, skippable with a click or key press.
- Section titles rise letter by letter, vertical side labels stay pinned while a section scrolls, buttons lean toward the cursor.
- Smooth scrolling with [Lenis](https://github.com/darkroomengineering/lenis) on desktop; phones keep native scrolling.
- Native view transitions between pages, with project names morphing from the list into the case study title.
- The theme switch spreads out in a circle from the toggle.
- All motion turns off when the visitor's system asks for reduced motion.

**Accessibility**

- Semantic landmarks, ordered headings, skip link, visible focus, keyboard-reachable everything.
- AA contrast in the dark and light themes; the theme follows the system setting until the visitor picks one.
- Screen readers get the full text of animated titles; decorative elements are hidden from them.

**SEO**

- Canonical URLs, `hreflang` for all three languages, sitemap and robots.txt.
- Open Graph and Twitter cards; `Person`, `WebSite`, `CreativeWork` and `BreadcrumbList` structured data.

**Security**

- Hash-based Content Security Policy generated at build time, plus security headers in [`vercel.json`](vercel.json).
- The Google API key behind the performance check is restricted to this domain and to the PageSpeed Insights API.

## Tech stack

| Area      | Tools                                                                 |
| --------- | --------------------------------------------------------------------- |
| Framework | Astro 7, TypeScript (strictest)                                       |
| Styling   | Plain CSS with custom properties and scoped component styles          |
| Motion    | Lenis, Web Animations API, View Transitions API, CSS scroll timelines |
| Graphics  | OGL (WebGL particles), d3-geo + Natural Earth (404 game, build time)  |
| Fonts     | Bodoni Moda and Geist (SIL Open Font License)                         |
| Services  | Web3Forms (contact form), Google PageSpeed Insights API, Cal.com      |
| Quality   | ESLint, typescript-eslint, jsx-a11y, Prettier, Lighthouse CI          |
| Hosting   | Vercel                                                                |

## Getting started

Requires Node.js `22.23.4+` or `24+`.

```bash
git clone https://github.com/alem43/Alem-Begunic-Portfolio.git
cd Alem-Begunic-Portfolio
npm ci
cp .env.example .env   # optional, see below
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

| Command           | What it does                             |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Dev server with hot reload               |
| `npm run build`   | Production build into `dist/`            |
| `npm run preview` | Serve the production build               |
| `npm run check`   | Type-check `.astro` and `.ts` files      |
| `npm run lint`    | ESLint                                   |
| `npm run format`  | Prettier                                 |
| `npm run verify`  | Lint, type-check, format check and build |

### Environment variables

Both are optional and public by design. Set them in `.env` locally and in Vercel under **Settings → Environment Variables**, then redeploy.

| Variable               | What it does                                                                                 |
| ---------------------- | -------------------------------------------------------------------------------------------- |
| `PUBLIC_WEB3FORMS_KEY` | Shows the contact form. Free key from [web3forms.com](https://web3forms.com).                |
| `PUBLIC_PSI_KEY`       | Raises the request limit of the performance check. Google API key restricted to this domain. |

## Editing content

| What                                       | Where                                                                                    |
| ------------------------------------------ | ---------------------------------------------------------------------------------------- |
| Name, email, links, booking link, site URL | [`src/data/site.ts`](src/data/site.ts)                                                   |
| All page text, per language, "Now" line    | [`src/i18n/en.ts`](src/i18n/en.ts), [`bs.ts`](src/i18n/bs.ts), [`de.ts`](src/i18n/de.ts) |
| Projects, case studies, Lighthouse scores  | [`src/data/projects.ts`](src/data/projects.ts)                                           |
| Countries in the 404 game                  | [`src/data/countries.ts`](src/data/countries.ts)                                         |
| Colors, spacing, type                      | [`src/styles/global.css`](src/styles/global.css)                                         |

- A new text field goes into [`src/i18n/types.ts`](src/i18n/types.ts) first; TypeScript then flags every language that is missing it.
- A new project needs an entry in `projects.ts` and a `.vt-<slug>` rule in `global.css` for the title transition.
- Adding `src/assets/portrait.jpg` shows a portrait in the About section.

## Project structure

```
.
├── .github/
│   ├── workflows/ci.yml   # Lint, type-check, build, Lighthouse CI
│   └── dependabot.yml     # Monthly dependency updates
├── docs/                  # README screenshots
├── public/                # Favicons, Open Graph image, robots.txt
├── src/
│   ├── assets/projects/   # Project screenshots, optimized at build time
│   ├── components/        # Header, sections, footer, small UI pieces
│   ├── data/              # Site config, projects, 404 game shapes
│   ├── i18n/              # Text for English, Bosnian and German
│   ├── layouts/           # <head>, meta tags, structured data, page shell
│   ├── pages/             # Routes: /, /bs, /de, /work/*, /cv, /audit, /accessibility, 404
│   ├── scripts/           # Intro, theme, smooth scroll, cursor, particles, audit, game
│   ├── styles/global.css  # Design tokens, base styles, print styles
│   └── views/             # Page templates shared by all three languages
├── astro.config.mjs       # Fonts, CSP, sitemap
├── lighthouserc.json      # Lighthouse CI thresholds
└── vercel.json            # Security headers and caching
```

## Deployment

Static build on Vercel; [`vercel.json`](vercel.json) sets the framework, build command and headers. Any static host works with `npm run build` and the `dist/` folder.

## License

Code © Alem Begunić. All rights reserved. The source is public for reference; please don't reuse the design, text or images as your own portfolio.

Fonts are licensed under the SIL Open Font License 1.1. Country shapes come from [Natural Earth](https://www.naturalearthdata.com) (public domain) via [world-atlas](https://github.com/topojson/world-atlas).
