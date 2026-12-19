import { createContext, useContext, type ReactNode } from "react";

// Idiomas do site. Português é o padrão e fica nas URLs de sempre; o inglês fica em /en/.
export type Locale = "pt" | "en";
export const LOCALES: Locale[] = ["pt", "en"];
export const HTML_LANG: Record<Locale, string> = { pt: "pt-BR", en: "en" };
export const OG_LOCALE: Record<Locale, string> = { pt: "pt_BR", en: "en_US" };

const EN_PREFIX = "/en";

/** "/en/blog/" -> { locale: "en", rest: "/blog/" }; "/blog/" -> { locale: "pt", rest: "/blog/" }. */
export const splitLocale = (path: string): { locale: Locale; rest: string } =>
  path === EN_PREFIX || path.startsWith(`${EN_PREFIX}/`)
    ? { locale: "en", rest: path.slice(EN_PREFIX.length) || "/" }
    : { locale: "pt", rest: path };

/** Prefixa um caminho do site com o idioma: withLocale("en", "/blog/") -> "/en/blog/". Âncoras e links externos passam direto. */
export const withLocale = (locale: Locale, path: string) =>
  locale === "pt" || !path.startsWith("/") ? path : `${EN_PREFIX}${path}`;

type LocaleState = {
  locale: Locale;
  /** A mesma página no outro idioma (para o seletor PT/EN). */
  alternate: string;
};

const LocaleContext = createContext<LocaleState>({ locale: "pt", alternate: "/en/" });

export const LocaleProvider = ({ value, children }: { value: LocaleState; children: ReactNode }) => (
  <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
);

export const useLocale = () => useContext(LocaleContext);
