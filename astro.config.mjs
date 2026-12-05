import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";

const LATIN =
  "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const LATIN_EXT =
  "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF";

const bodoni = (subset, style) => ({
  src: [`@fontsource-variable/bodoni-moda/files/bodoni-moda-${subset}-opsz-${style}.woff2`],
  weight: "400 900",
  style,
  unicodeRange: [subset === "latin" ? LATIN : LATIN_EXT],
});

const geist = (subset) => ({
  src: [`@fontsource-variable/geist/files/geist-${subset}-wght-normal.woff2`],
  weight: "100 900",
  style: "normal",
  unicodeRange: [subset === "latin" ? LATIN : LATIN_EXT],
});

export default defineConfig({
  site: "https://alem-begunic-portfolio.vercel.app",
  trailingSlash: "never",
  build: { inlineStylesheets: "always" },
  integrations: [sitemap({ i18n: { defaultLocale: "en", locales: { en: "en", bs: "bs", de: "de" } } })],
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Bodoni Moda",
      cssVariable: "--font-display",
      fallbacks: ["Georgia", "serif"],
      options: {
        variants: [
          bodoni("latin", "normal"),
          bodoni("latin-ext", "normal"),
          bodoni("latin", "italic"),
          bodoni("latin-ext", "italic"),
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Geist",
      cssVariable: "--font-body",
      fallbacks: ["system-ui", "sans-serif"],
      options: { variants: [geist("latin"), geist("latin-ext")] },
    },
  ],
  markdown: { syntaxHighlight: false },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "connect-src 'self' https://api.web3forms.com https://www.googleapis.com",
        "form-action 'self' https://api.web3forms.com",
        "base-uri 'self'",
        "object-src 'none'",
      ],
    },
  },
});
