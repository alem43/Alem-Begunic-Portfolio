import type { ImageMetadata } from "astro";
import kalora from "../assets/projects/kalora.webp";
import geotagger from "../assets/projects/geotagger.webp";
import furniro from "../assets/projects/furniro.webp";
import mntn from "../assets/projects/mntn.webp";

export interface Lighthouse {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  source: "live site" | "local build";
}

export interface Project {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  highlights: string[];
  stack: string[];
  hosting?: string[];
  live: string;
  source?: string;
  image: ImageMetadata;
  imageAlt: string;
  lighthouse: Lighthouse;
}

export const projects: Project[] = [
  {
    slug: "kalora",
    name: "Kalora",
    kind: "Full-stack nutrition tracking app",
    summary:
      "Built solo from idea to production. Kalora logs what you eat with its time, grams and calories so the food you enjoy still fits the goals you set.",
    highlights: [
      "REST API, database schema, email and Google OAuth sign-in, responsive React frontend",
      "Personalized calorie targets and meal-timing insights over 30-day windows",
      "Local USDA food index that ranks generic foods above branded ones for accurate search",
      "Hardened for launch: CSP and security headers, measured performance, preview deploys, rollback plan",
    ],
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
    imageAlt:
      "Kalora landing page: the headline “Enjoy your food. Understand it. Make it fit your goals.” beside a burger",
    lighthouse: { performance: 99, accessibility: 96, bestPractices: 96, seo: 100, source: "live site" },
  },
  {
    slug: "geotagger",
    name: "Geotagger",
    kind: "Location-guessing web game",
    summary:
      "Players post a photo and pin where it was taken. Others guess the spot on a map and see how far off they were.",
    highlights: [
      "Registration and login, photo uploads and map-based guessing with distance scoring",
      "React frontend and Hono API on Drizzle ORM with Turso",
      "Built pixel-perfect from a supplied design",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Hono", "Drizzle ORM", "Turso"],
    hosting: ["Vercel", "Render"],
    live: "https://geotagger-omega.vercel.app",
    source: "https://github.com/alem43/geotagger",
    image: geotagger,
    imageAlt: "Geotagger landing page with the headline “Explore the world with Geotagger!” over a world map",
    lighthouse: { performance: 91, accessibility: 98, bestPractices: 96, seo: 92, source: "live site" },
  },
  {
    slug: "furniro",
    name: "Furniro",
    kind: "Furniture e-commerce front-end",
    summary: "Hand-coded in SCSS from a Figma design, responsive down to small phones.",
    highlights: [],
    stack: ["HTML", "SCSS", "JavaScript"],
    live: "https://furniro2-eight.vercel.app",
    image: furniro,
    imageAlt: "Furniro home page with a “Discover Our New Collection” banner",
    lighthouse: { performance: 94, accessibility: 100, bestPractices: 100, seo: 100, source: "local build" },
  },
  {
    slug: "mntn",
    name: "MNTN",
    kind: "Hiking guide landing page",
    summary: "Plain CSS from a Figma design, with optimized assets and semantic HTML.",
    highlights: [],
    stack: ["HTML", "CSS"],
    live: "https://mntn-woad-three.vercel.app",
    image: mntn,
    imageAlt: "MNTN landing page: “Be Prepared For The Mountains And Beyond!” over a mountain range",
    lighthouse: { performance: 92, accessibility: 96, bestPractices: 100, seo: 100, source: "local build" },
  },
];
