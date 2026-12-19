import {
  ADDRESS, CNPJ, YEARS_BLACK_BELT, YEARS_JIU_JITSU, HOURS, INSTAGRAM_URL, LEGAL_NAME, MAPS_URL, SITE_NAME, SITE_URL, SPONSORS, WHATSAPP_NUMBER, YOUTUBE_URL,
} from "@/content/site";
import { POSTS, POSTS_BY_DATE, localizePost, type LocalizedPost } from "@/content/posts";
import { content } from "@/i18n/content";
import { HTML_LANG, LOCALES, OG_LOCALE, type Locale } from "@/i18n/locale";
import { pagePath, type PageKey } from "@/i18n/pages";
import { ui } from "@/i18n/ui";

// Fonte única das rotas públicas: prerender, sitemap, robots e títulos leem daqui (padrão Claryon).
// Cada página existe em português (padrão, URLs de sempre) e em inglês (/en/), ligadas por hreflang.

export { SITE_URL };
type JsonLd = Record<string, unknown>;

export type RouteMeta = {
  path: string;
  lang: Locale;
  title: string;
  description: string;
  noindex?: boolean;
  /** A mesma página em cada idioma (hreflang no <head> e no sitemap). */
  alternates?: Record<Locale, string>;
  sitemap?: { lastmod: string; changefreq: string; priority: number };
  jsonLd: JsonLd[];
  /** Open Graph: padrão é website com a imagem de compartilhamento da marca. */
  og?: { type: "article"; image: string; imageAlt: string; published: string; modified: string; section: string };
};

const OG_IMAGE = `${SITE_URL}/og/black-helmet-share.jpg`;
const ORG_ID = `${SITE_URL}/#academia`;
const PERSON_ID = `${SITE_URL}/#mauricio-melo`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const LASTMOD = "2026-11-27";
/** Data em que a versão em inglês entrou no ar. */
const LASTMOD_EN = "2026-12-19";
const lastmod = (locale: Locale) => (locale === "pt" ? LASTMOD : LASTMOD_EN);
const latest = (dates: string[]) => [...dates].sort().reverse()[0];

/** Textos do JSON-LD em cada idioma (os fatos vêm de site.ts / site.en.ts). */
const LD = {
  pt: {
    academyDescription:
      "Academia de Jiu-Jitsu no bairro Garcia, em Blumenau (SC), desde 1998. Turmas de adulto do iniciante ao avançado, mulheres, kids a partir de 5 anos, No-Gi, Wrestling para Jiu-Jitsu e aula particular, com o Mauricio Melo, faixa preta 6º grau de Carlos Gracie Jr.",
    amenities: ["Tatame padrão olímpico", "Ambiente climatizado", "Sala de espera com transmissão ao vivo", "Turmas com número limitado de alunos"],
    offers: [
      "Jiu-Jitsu adulto (iniciante ao avançado)",
      "Jiu-Jitsu para mulheres",
      "Jiu-Jitsu kids (a partir de 5 anos)",
      "No-Gi",
      "Wrestling para Jiu-Jitsu",
      "Aula particular",
      "Aula experimental",
    ],
    jobs: {
      mariaHelena: "Professora de Jiu-Jitsu kids, faixa preta",
      andrews: "Instrutor de Jiu-Jitsu kids",
      germano: "Professor de Jiu-Jitsu e grappling, faixa preta",
    },
    personTitle: "Mestre de Jiu-Jitsu, faixa preta 6º grau",
    personDescription: `Faixa preta 6º grau de Carlos Gracie Jr., com ${YEARS_JIU_JITSU} anos de Jiu-Jitsu e ${YEARS_BLACK_BELT} de faixa preta. Fundador e professor da Black Helmet Team, em Blumenau (SC).`,
    awards: /Ouro|Bronze|campeão|Competidor/,
    selfDefense: "Defesa pessoal",
    home: {
      title: "Jiu-Jitsu em Blumenau | Black Helmet Team · Mauricio Melo",
      description:
        "Jiu-Jitsu no Garcia, em Blumenau, com o Mauricio Melo, faixa preta 6º grau. Turmas para adultos de todas as idades, mulheres e kids a partir de 5 anos. Agende sua aula.",
      pageName: "Jiu-Jitsu em Blumenau | Black Helmet Team",
    },
    privacy: { title: "Política de privacidade | Black Helmet Team", description: "Como a Black Helmet Team trata os dados enviados pelo site e pelo WhatsApp." },
    links: {
      title: "Links | Black Helmet Team · Jiu-Jitsu em Blumenau",
      description: "Agende sua aula experimental pelo WhatsApp, conheça o site e trace a rota até a Black Helmet, no Garcia, em Blumenau.",
    },
    blog: {
      title: "Blog de Jiu-Jitsu | Black Helmet Team · Blumenau",
      description:
        "Técnicas explicadas pelo Mauricio Melo, bastidores do ADCC, graduações da equipe e o que o Jiu-Jitsu ensina para adultos e crianças. Black Helmet, Blumenau.",
      name: "Blog da Black Helmet Team",
    },
  },
  en: {
    academyDescription:
      "Jiu-Jitsu academy in the Garcia neighborhood of Blumenau (Santa Catarina, Brazil), since 1998. Adult classes from beginner to advanced, women, kids from age 5, No-Gi, Wrestling for Jiu-Jitsu and private lessons, with Mauricio Melo, a 6th-degree black belt under Carlos Gracie Jr.",
    amenities: ["Olympic-standard mats", "Air-conditioned space", "Waiting room with a live feed", "Limited class sizes"],
    offers: [
      "Adult Jiu-Jitsu (beginner to advanced)",
      "Jiu-Jitsu for women",
      "Kids Jiu-Jitsu (from age 5)",
      "No-Gi",
      "Wrestling for Jiu-Jitsu",
      "Private lessons",
      "Trial class",
    ],
    jobs: {
      mariaHelena: "Kids Jiu-Jitsu professor, black belt",
      andrews: "Kids Jiu-Jitsu instructor",
      germano: "Jiu-Jitsu and grappling professor, black belt",
    },
    personTitle: "Jiu-Jitsu master, 6th-degree black belt",
    personDescription: `6th-degree black belt under Carlos Gracie Jr., with ${YEARS_JIU_JITSU} years of Jiu-Jitsu and ${YEARS_BLACK_BELT} as a black belt. Founder and instructor of Black Helmet Team, in Blumenau (Santa Catarina, Brazil).`,
    awards: /Gold|Bronze|champion|Competitor/,
    selfDefense: "Self-defense",
    home: {
      title: "Jiu-Jitsu in Blumenau, Brazil | Black Helmet Team · Mauricio Melo",
      description:
        "Jiu-Jitsu in Garcia, Blumenau (Brazil), with Mauricio Melo, a 6th-degree black belt. Classes for adults of all ages, women and kids from age 5. Book your class.",
      pageName: "Jiu-Jitsu in Blumenau | Black Helmet Team",
    },
    privacy: { title: "Privacy policy | Black Helmet Team", description: "How Black Helmet Team handles the data you send through the website and WhatsApp." },
    links: {
      title: "Links | Black Helmet Team · Jiu-Jitsu in Blumenau",
      description: "Book your trial class on WhatsApp, explore the website and get directions to Black Helmet, in Garcia, Blumenau.",
    },
    blog: {
      title: "Jiu-Jitsu Blog | Black Helmet Team · Blumenau",
      description:
        "Techniques explained by Mauricio Melo, behind the scenes at ADCC, team promotions and what Jiu-Jitsu teaches adults and kids. Black Helmet, Blumenau.",
      name: "Black Helmet Team Blog",
    },
  },
} satisfies Record<Locale, unknown>;

const academy = (locale: Locale): JsonLd => {
  const t = LD[locale];
  return {
    "@type": ["SportsActivityLocation", "ExerciseGym"],
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: ["Black Helmet", "Black Helmet Jiu-Jitsu", LEGAL_NAME],
    description: t.academyDescription,
    url: `${SITE_URL}${pagePath("home", locale)}`,
    logo: `${SITE_URL}/img/selo-384.png`,
    image: OG_IMAGE,
    telephone: `+${WHATSAPP_NUMBER}`,
    taxID: CNPJ,
    foundingDate: "1998",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.city,
      addressRegion: ADDRESS.region,
      postalCode: ADDRESS.postalCode,
      addressCountry: "BR",
    },
    hasMap: MAPS_URL,
    areaServed: [
      { "@type": "City", name: "Blumenau" },
      { "@type": "Place", name: "Garcia, Blumenau" },
    ],
    openingHoursSpecification: HOURS.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    sport: "Brazilian Jiu-Jitsu",
    amenityFeature: t.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    makesOffer: t.offers.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    founder: { "@id": PERSON_ID },
    employee: [
      { "@id": PERSON_ID },
      { "@type": "Person", name: "Maria Helena", jobTitle: t.jobs.mariaHelena },
      { "@type": "Person", name: "Andrews", jobTitle: t.jobs.andrews },
      // Professor Germano: confirmado pelo Leo em 18/12/2026 (dá aula de grappling com o Mauricio).
      { "@type": "Person", name: "Germano", jobTitle: t.jobs.germano },
    ],
    sponsor: SPONSORS.map((sp) => ({ "@type": "Organization", name: sp.name, url: sp.site })),
    sameAs: [INSTAGRAM_URL, YOUTUBE_URL],
  };
};

const person = (locale: Locale): JsonLd => {
  const t = LD[locale];
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Mauricio Melo",
    jobTitle: t.personTitle,
    description: t.personDescription,
    award: content(locale).TITLES.filter((title) => t.awards.test(title)),
    knowsAbout: ["Brazilian Jiu-Jitsu", "No-Gi", "Grappling", "ADCC", t.selfDefense],
    worksFor: { "@id": ORG_ID },
    homeLocation: { "@type": "City", name: "Blumenau" },
    sameAs: [INSTAGRAM_URL, YOUTUBE_URL],
  };
};

/** O site é um só, nos dois idiomas. */
const website = (): JsonLd => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  inLanguage: LOCALES.map((l) => HTML_LANG[l]),
  publisher: { "@id": ORG_ID },
});

const faqPage = (locale: Locale): JsonLd => ({
  "@type": "FAQPage",
  "@id": `${SITE_URL}${pagePath("home", locale)}#faq`,
  mainEntity: content(locale).FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const graph = (...nodes: JsonLd[]): JsonLd => ({ "@context": "https://schema.org", "@graph": nodes });

const crumbs = (items: [string, string][]): JsonLd => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
});

const alternatesOf = (key: PageKey) => Object.fromEntries(LOCALES.map((l) => [l, pagePath(key, l)])) as Record<Locale, string>;

const homeRoute = (locale: Locale): RouteMeta => {
  const t = LD[locale].home;
  const path = pagePath("home", locale);
  return {
    path,
    lang: locale,
    title: t.title,
    description: t.description,
    alternates: alternatesOf("home"),
    sitemap: { lastmod: lastmod(locale), changefreq: "monthly", priority: locale === "pt" ? 1 : 0.8 },
    jsonLd: [
      graph(academy(locale), person(locale), website(), {
        "@type": "WebPage",
        "@id": `${SITE_URL}${path}#webpage`,
        url: `${SITE_URL}${path}`,
        name: t.pageName,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: HTML_LANG[locale],
        dateModified: lastmod(locale),
      }, faqPage(locale)),
    ],
  };
};

const privacyRoute = (locale: Locale): RouteMeta => ({
  path: pagePath("privacy", locale),
  lang: locale,
  ...LD[locale].privacy,
  alternates: alternatesOf("privacy"),
  sitemap: { lastmod: lastmod(locale), changefreq: "yearly", priority: 0.2 },
  jsonLd: [graph(website())],
});

export const NOT_FOUND_ROUTE: RouteMeta = {
  path: "/404",
  lang: "pt",
  title: "Página não encontrada | Black Helmet Team",
  description: "Essa página não existe. Volte para o início e agende sua aula de Jiu-Jitsu em Blumenau.",
  noindex: true,
  jsonLd: [],
};

/** Página da bio do Instagram: noindex e fora do sitemap (é um atalho, não conteúdo novo). */
const linksRoute = (locale: Locale): RouteMeta => ({
  path: pagePath("links", locale),
  lang: locale,
  ...LD[locale].links,
  noindex: true,
  jsonLd: [],
});

const blogRoute = (locale: Locale): RouteMeta => {
  const t = LD[locale].blog;
  const path = pagePath("blog", locale);
  const home = ui(locale).blog.home;
  const posts = POSTS_BY_DATE.map((p) => localizePost(p, locale));
  return {
    path,
    lang: locale,
    title: t.title,
    description: t.description,
    alternates: alternatesOf("blog"),
    sitemap: { lastmod: latest([...POSTS.map((p) => p.modified), ...(locale === "en" ? [LASTMOD_EN] : [])]), changefreq: "weekly", priority: 0.6 },
    jsonLd: [
      graph(website(), {
        "@type": "Blog",
        "@id": `${SITE_URL}${path}#blog`,
        url: `${SITE_URL}${path}`,
        name: t.name,
        inLanguage: HTML_LANG[locale],
        publisher: { "@id": ORG_ID },
        isPartOf: { "@id": WEBSITE_ID },
        blogPost: posts.map((p) => ({ "@id": `${SITE_URL}${p.path}#post` })),
      }, crumbs([[home, pagePath("home", locale)], ["Blog", path]])),
    ],
  };
};

const postRoute = (p: LocalizedPost): RouteMeta => {
  const url = `${SITE_URL}${p.path}`;
  const ogImage = `${SITE_URL}/og/blog/${p.slug}.jpg`;
  const videos = p.body.flatMap((b) => (b.type === "video" ? [`https://www.youtube.com/watch?v=${b.id}`] : []));
  const t = ui(p.locale).blog;
  const section = t.categories[p.category];
  const modified = p.locale === "pt" ? p.modified : LASTMOD_EN;
  return {
    path: p.path,
    lang: p.locale,
    title: `${p.seoTitle} | Black Helmet`,
    description: p.description,
    alternates: Object.fromEntries(LOCALES.map((l) => [l, l === p.locale ? p.path : p.alternatePath])) as Record<Locale, string>,
    sitemap: { lastmod: modified, changefreq: "yearly", priority: 0.5 },
    og: { type: "article", image: ogImage, imageAlt: p.cover.alt, published: p.published, modified, section },
    jsonLd: [
      graph(website(), {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        mainEntityOfPage: url,
        url,
        headline: p.title,
        description: p.description,
        image: [ogImage, `${SITE_URL}${p.cover.src}`],
        datePublished: p.published,
        dateModified: modified,
        inLanguage: HTML_LANG[p.locale],
        articleSection: section,
        author: p.author === "mauricio" ? { "@id": PERSON_ID } : { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        isPartOf: { "@id": `${SITE_URL}${pagePath("blog", p.locale)}#blog` },
        about: { "@id": ORG_ID },
        ...(p.locale === "en" ? { translationOfWork: { "@id": `${SITE_URL}${p.alternatePath}#post` } } : {}),
        ...(videos.length ? { video: videos.map((v) => ({ "@type": "VideoObject", name: p.title, url: v, embedUrl: v.replace("watch?v=", "embed/") })) } : {}),
      }, {
        // Nós citados pelo @id (precisam existir no mesmo grafo).
        "@type": ["SportsActivityLocation", "ExerciseGym"], "@id": ORG_ID, name: SITE_NAME, url: `${SITE_URL}${pagePath("home", p.locale)}`, logo: `${SITE_URL}/img/selo-384.png`,
      }, { "@type": "Person", "@id": PERSON_ID, name: "Mauricio Melo", url: `${SITE_URL}${pagePath("home", p.locale)}#professor` },
      crumbs([[t.home, pagePath("home", p.locale)], ["Blog", pagePath("blog", p.locale)], [p.seoTitle, p.path]])),
    ],
  };
};

export const getRoutes = (): RouteMeta[] =>
  LOCALES.flatMap((l) => [homeRoute(l), privacyRoute(l), blogRoute(l), linksRoute(l), ...POSTS.map((p) => postRoute(localizePost(p, l)))]);

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const jsonForScript = (data: unknown) => JSON.stringify(data, null, 2).replace(/</g, "\\u003c");

/** hreflang de uma rota: uma linha por idioma e x-default apontando para o português. */
export const hreflangs = (route: RouteMeta) =>
  route.alternates
    ? [...LOCALES.map((l) => ({ lang: HTML_LANG[l], href: `${SITE_URL}${route.alternates![l]}` })), { lang: "x-default", href: `${SITE_URL}${route.alternates.pt}` }]
    : [];

export const renderHead = (route: RouteMeta): string => {
  const url = `${SITE_URL}${route.path}`;
  const otherLocales = LOCALES.filter((l) => l !== route.lang);
  const tags = [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    route.noindex
      ? `<meta name="robots" content="noindex, follow" />`
      : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    !route.noindex && `<link rel="canonical" href="${url}" />`,
    ...(route.noindex ? [] : hreflangs(route).map((h) => `<link rel="alternate" hreflang="${h.lang}" href="${h.href}" />`)),
    `<meta name="geo.region" content="BR-SC" />`,
    `<meta name="geo.placename" content="Blumenau" />`,
    `<meta property="og:type" content="${route.og?.type ?? "website"}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="${OG_LOCALE[route.lang]}" />`,
    ...(route.alternates ? otherLocales.map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />`) : []),
    !route.noindex && `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `<meta property="og:image" content="${route.og?.image ?? OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(route.og?.imageAlt ?? (route.lang === "en" ? "Black Helmet Team seal, Jiu-Jitsu in Blumenau since 1998" : "Selo da Black Helmet Team, Jiu-Jitsu em Blumenau desde 1998"))}" />`,
    route.og && `<meta property="article:published_time" content="${route.og.published}" />`,
    route.og && `<meta property="article:modified_time" content="${route.og.modified}" />`,
    route.og && `<meta property="article:section" content="${escapeHtml(route.og.section)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `<meta name="twitter:image" content="${route.og?.image ?? OG_IMAGE}" />`,
    ...route.jsonLd.map((d) => `<script type="application/ld+json">\n${jsonForScript(d)}\n</script>`),
  ];
  return tags.filter(Boolean).join("\n  ");
};
