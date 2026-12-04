<div align="center">

# Alem Begunić — Portfolio

**Front-end developer focused on performance, technical SEO and accessibility.**

Single-page portfolio built with React 19, Vite 7, Tailwind CSS and GSAP.

[![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-20232a?logo=vite&logoColor=ffd62e)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-20232a?logo=tailwindcss&logoColor=38bdf8)](https://tailwindcss.com)
[![GSAP](https://img.shields.io/badge/GSAP-3-20232a?logo=greensock&logoColor=88ce02)](https://gsap.com)

[**Live site**](https://YOUR-PORTFOLIO-URL) · [**Hire me on Upwork**](https://www.upwork.com/freelancers/~01abb632abe0959be4) · [**GitHub**](https://github.com/alem43)

</div>

---

## Featured projects

Every project is deployed and linked. On the live site, hovering a card reveals its Lighthouse scores.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://geotagger-omega.vercel.app/"><img src="src/assets/images/geotagger_thumbnail.webp" alt="Geotagger screenshot"></a>
      <h3><a href="https://geotagger-omega.vercel.app/">Geotagger</a></h3>
      Location guessing game.
    </td>
    <td width="50%" valign="top">
      <a href="https://kalora.vercel.app/"><img src="src/assets/images/kalora_thumbnail.webp" alt="Kalora screenshot"></a>
      <h3><a href="https://kalora.vercel.app/">Kalora</a></h3>
      Nutrition and meal tracking app.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://furniro2-eight.vercel.app/"><img src="src/assets/images/furniro_thumbnail.webp" alt="Furniro screenshot"></a>
      <h3><a href="https://furniro2-eight.vercel.app/">Furniro</a></h3>
      Furniture e-commerce website.
    </td>
    <td width="50%" valign="top">
      <a href="https://mntn-woad-three.vercel.app/"><img src="src/assets/images/mntn_thumbnail.webp" alt="MNTN screenshot"></a>
      <h3><a href="https://mntn-woad-three.vercel.app/">MNTN</a></h3>
      Hiking guide landing page.
    </td>
  </tr>
</table>

## Highlights

- **Smooth scrolling** with GSAP `ScrollSmoother` and scroll-linked hero scaling via `ScrollTrigger`.
- **Pinned horizontal scroll** section with Recharts bar charts for SEO, performance and accessibility.
- **WebGL particle field** rendered with [OGL](https://github.com/oframe/ogl), blended with `mix-blend-difference`.
- **Dark / light theme** stored in `localStorage`. Dark mode adds a mouse-parallax backdrop; light mode adds animated snowfall.
- **Custom cursor** with eased dot and ring that reacts to links and buttons.
- **Intro sequence**, fade-in-on-view text and animated underline links.
- **Lean assets**: WebP images, lazy loading and a self-hosted WOFF2 display font.

## Page structure

| Section        | Component        | Content                                              |
| -------------- | ---------------- | ---------------------------------------------------- |
| Intro          | `Intro.jsx`      | Full-screen name reveal                              |
| Hero           | `Hero.jsx`       | Name and specialization, parallax or snow background |
| Profile        | `Profile.jsx`    | Short statement on approach                          |
| Collection     | `Collection.jsx` | Project cards with Lighthouse score reveal           |
| Metrics        | `Metrics.jsx`    | Horizontal before/after charts                       |
| Connect        | `Connect.jsx`    | Upwork call to action and social links               |

## Tech stack

| Area       | Tools                                                    |
| ---------- | -------------------------------------------------------- |
| Framework  | React 19, Vite 7                                         |
| Styling    | Tailwind CSS 3, PostCSS, Autoprefixer                    |
| Animation  | GSAP (ScrollTrigger, ScrollSmoother)                     |
| Graphics   | OGL (WebGL)                                              |
| Charts     | Recharts                                                 |
| Utilities  | react-intersection-observer, react-scroll                |
| Quality    | ESLint 9 (flat config) with React Hooks rules            |
| Hosting    | Vercel                                                   |

## Getting started

**Requirements:** Node.js `20.19+` or `22.12+`, npm.

```bash
git clone https://github.com/alem43/Alem-Begunic-Portfolio.git
cd Alem-Begunic-Portfolio
npm ci
npm run dev
```

The dev server runs at [http://localhost:3000](http://localhost:3000).

### Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the dev server with HMR        |
| `npm run build`   | Build for production into `dist/`    |
| `npm run preview` | Serve the production build locally   |
| `npm run lint`    | Run ESLint                           |

## Project structure

```
.
├── public/
│   ├── fonts/              # Self-hosted display font (WOFF2)
│   └── logo.svg            # Favicon
├── src/
│   ├── assets/
│   │   ├── components/     # Page sections and visual effects
│   │   └── images/         # Project thumbnails, Lighthouse scores, icons
│   ├── App.jsx             # Section layout
│   ├── index.css           # Tailwind layers, fonts, animations
│   └── main.jsx            # Entry point
├── index.html
├── tailwind.config.js
└── vite.config.js
```

## Deployment

The site is a static build. On Vercel, import the repository and keep the **Vite** preset:

| Setting          | Value           |
| ---------------- | --------------- |
| Build command    | `npm run build` |
| Output directory | `dist`          |

Any static host (Netlify, Cloudflare Pages, GitHub Pages) works with the same settings.

## Contact

Open to freelance projects and internships.

- Upwork: [Alem Begunić](https://www.upwork.com/freelancers/~01abb632abe0959be4)
- GitHub: [@alem43](https://github.com/alem43)

## License

© Alem Begunić. All rights reserved.

The source is public for reference. Please do not reuse the design, content or images as your own portfolio.
