import { withLocale, type Locale } from "./locale";

/** Páginas fixas: o caminho em português e o do inglês (sem o /en). Toda rota nova entra aqui, em src/App.tsx e em src/seo/routes.ts. */
export const PAGES = {
  home: { pt: "/", en: "/" },
  privacy: { pt: "/privacidade/", en: "/privacy/" },
  blog: { pt: "/blog/", en: "/blog/" },
  links: { pt: "/links/", en: "/links/" },
} as const;
export type PageKey = keyof typeof PAGES;

/** Caminho público de uma página fixa no idioma: pagePath("privacy", "en") -> "/en/privacy/". */
export const pagePath = (key: PageKey, locale: Locale) => withLocale(locale, PAGES[key][locale]);
