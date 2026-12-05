import { en } from "./en";
import { bs } from "./bs";
import { de } from "./de";
import type { UI } from "./types";

export type { UI } from "./types";

export const languages = { en: "English", bs: "Bosanski", de: "Deutsch" } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export const defaultLang: Lang = "en";

export const ui: Record<Lang, UI> = { en, bs, de };

export function localize(lang: Lang, path = "/"): string {
  if (lang === defaultLang) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}
