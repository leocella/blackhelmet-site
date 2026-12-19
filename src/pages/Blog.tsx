import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PostCard } from "@/components/PostCard";
import { Arrow, SealLabel } from "@/components/ui";
import { postsByDate } from "@/content/posts";
import { useLocale } from "@/i18n/locale";
import { pagePath } from "@/i18n/pages";
import { useUi } from "@/i18n/ui";
import { track } from "@/lib/track";

export const Blog = () => {
  const { locale } = useLocale();
  const t = useUi().blog;
  const home = pagePath("home", locale);
  return (
    <>
      <Header onHome={false} current={pagePath("blog", locale)} />
      <main id="conteudo">
        <section className="grain relative overflow-hidden bg-helmet pb-14 pt-[104px] sm:pb-20 sm:pt-[132px]">
          <div className="wrap relative">
            <nav aria-label={t.breadcrumbAria} className="text-[13px] font-medium text-steel-mid">
              <ol className="flex items-center gap-2">
                <li><a href={home} className="transition-colors hover:text-crest">{t.home}</a></li>
                <li aria-hidden="true">/</li>
                <li className="text-steel">Blog</li>
              </ol>
            </nav>
            <SealLabel left className="rise mt-8 text-steel">{t.label}</SealLabel>
            <h1 className="rise mt-5 max-w-[16ch] font-display text-[48px] font-semibold leading-[0.95] sm:text-[72px]" style={{ animationDelay: ".08s" }}>
              {t.title[0]} <span className="text-crest">{t.title[1]}</span>
            </h1>
            <p className="rise lead mt-6 max-w-2xl text-steel" style={{ animationDelay: ".16s" }}>{t.lead}</p>
            {t.note && <p className="rise mt-4 text-[14px] text-steel-mid" style={{ animationDelay: ".2s" }}>{t.note}</p>}
          </div>
        </section>

        <section aria-label="Posts" className="bg-bone py-16 text-helmet sm:py-24">
          <div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {postsByDate(locale).map((p) => <PostCard key={p.slug} post={p} headingLevel="h2" />)}
          </div>
          <div className="wrap mt-16">
            <a href={`${home}#agendar`} onClick={() => track("cta_click", { location: "blog" })} className="btn-primary w-full sm:w-auto">
              {t.cta} <Arrow />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};
