import { Home } from "@/pages/Home";
import { Privacy } from "@/pages/Privacy";
import { NotFound } from "@/pages/NotFound";
import { Blog } from "@/pages/Blog";
import { Post } from "@/pages/Post";
import { Links } from "@/pages/Links";
import { Consent } from "@/components/Consent";
import { findPost } from "@/content/posts";
import { LocaleProvider, splitLocale, type Locale } from "@/i18n/locale";
import { PAGES, pagePath, type PageKey } from "@/i18n/pages";

const normalize = (p: string) => (p.endsWith("/") ? p : `${p}/`);

const other = (locale: Locale): Locale => (locale === "pt" ? "en" : "pt");

export const App = ({ path }: { path: string }) => {
  const p = normalize(path);
  const { locale, rest } = splitLocale(p);
  const post = findPost(p);
  const key = (Object.keys(PAGES) as PageKey[]).find((k) => PAGES[k][locale] === rest);

  const page =
    post ? <Post post={post} /> :
    key === "home" ? <Home /> :
    key === "privacy" ? <Privacy /> :
    key === "blog" ? <Blog /> :
    key === "links" ? <Links /> :
    <NotFound />;

  const alternate = post ? post.alternatePath : key ? pagePath(key, other(locale)) : pagePath("home", other(locale));

  return (
    <LocaleProvider value={{ locale: post ? post.locale : locale, alternate }}>
      {page}
      <Consent />
    </LocaleProvider>
  );
};
