import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PostCard } from "@/components/PostCard";
import { Rich } from "@/components/Rich";
import { YouTube } from "@/components/YouTube";
import { Arrow, SealLabel, WhatsIcon } from "@/components/ui";
import { postsByDate, readingMinutes, type Block, type LocalizedPost } from "@/content/posts";
import { useContent } from "@/i18n/content";
import { pagePath } from "@/i18n/pages";
import { formatDate, useUi } from "@/i18n/ui";
import { track } from "@/lib/track";

const BlockView = ({ b }: { b: Block }) => {
  switch (b.type) {
    case "p":
      return <p><Rich text={b.text} /></p>;
    case "h2":
      return <h2 className="!mt-14 font-display text-[30px] font-semibold leading-[1.08] text-helmet sm:text-[36px]">{b.text}</h2>;
    case "ul":
    case "ol": {
      const L = b.type;
      return (
        <L className="space-y-3">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-4">
              {L === "ol" ? (
                <span className="grid h-8 w-8 shrink-0 place-items-center bg-crest font-display text-[17px] font-semibold text-helmet" aria-hidden="true">{i + 1}</span>
              ) : (
                <span className="mt-[11px] h-2 w-2 shrink-0 bg-crest" aria-hidden="true" />
              )}
              <span className={L === "ol" ? "pt-[3px]" : ""}><Rich text={it} /></span>
            </li>
          ))}
        </L>
      );
    }
    case "quote":
      return (
        <blockquote className="!my-10 border-l-4 border-crest pl-6">
          <p className="font-display text-[26px] font-medium leading-[1.2] text-helmet sm:text-[30px]">{b.text}</p>
          {b.cite && <cite className="mt-3 block text-[14px] not-italic text-steel-deep">{b.cite}</cite>}
        </blockquote>
      );
    case "video":
      return <YouTube id={b.id} title={b.title} />;
    case "img":
      return (
        <figure className="!my-10">
          <img src={b.src} alt={b.alt} width={b.width} height={b.height} loading="lazy" decoding="async" className="h-auto w-full bg-helmet" />
          {b.caption && <figcaption className="mt-3 text-[14px] text-steel-deep">{b.caption}</figcaption>}
        </figure>
      );
  }
};

export const Post = ({ post }: { post: LocalizedPost }) => {
  const { TRIAL_LABEL, WA_DEFAULT } = useContent();
  const ui = useUi();
  const t = ui.blog;
  const home = pagePath("home", post.locale);
  const blog = pagePath("blog", post.locale);
  const category = t.categories[post.category];
  const all = postsByDate(post.locale);
  const related = all.filter((p) => p.slug !== post.slug && p.category === post.category)
    .concat(all.filter((p) => p.slug !== post.slug && p.category !== post.category))
    .slice(0, 3);
  const author = post.author === "mauricio" ? "Mauricio Melo" : "Black Helmet Team";
  const portrait = post.cover.height > post.cover.width;

  return (
    <>
      <Header onHome={false} />
      <main id="conteudo">
        <article>
          <header className="grain relative overflow-hidden bg-helmet pb-14 pt-[104px] sm:pb-20 sm:pt-[128px]">
            <div className={`wrap relative grid items-end gap-10 ${portrait ? "lg:grid-cols-[1.25fr_0.75fr]" : "lg:grid-cols-[1.1fr_0.9fr]"} lg:gap-14`}>
              <div>
                <nav aria-label={t.breadcrumbAria} className="text-[13px] font-medium text-steel-mid">
                  <ol className="flex flex-wrap items-center gap-2">
                    <li><a href={home} className="transition-colors hover:text-crest">{t.home}</a></li>
                    <li aria-hidden="true">/</li>
                    <li><a href={blog} className="transition-colors hover:text-crest">Blog</a></li>
                    <li aria-hidden="true">/</li>
                    <li className="text-steel">{category}</li>
                  </ol>
                </nav>
                <SealLabel left className="rise mt-8 text-steel">{category}</SealLabel>
                <h1 className="rise mt-5 font-display text-[40px] font-semibold leading-[1] sm:text-[56px] lg:text-[60px]" style={{ animationDelay: ".08s" }}>
                  {post.title}
                </h1>
                <p className="rise lead mt-6 max-w-2xl text-steel" style={{ animationDelay: ".16s" }}>{post.description}</p>
                <p className="rise mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-steel-mid" style={{ animationDelay: ".24s" }}>
                  <span className="font-semibold text-ring">{author}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.published}>{formatDate(post.published, post.locale)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{t.readTime(readingMinutes(post))}</span>
                </p>
              </div>
              <div className={`rise relative overflow-hidden bg-helmet-2 ${portrait ? "aspect-[4/5]" : "aspect-[16/10]"}`} style={{ animationDelay: ".2s" }}>
                <img
                  src={post.cover.src}
                  alt={post.cover.alt}
                  width={post.cover.width}
                  height={post.cover.height}
                  {...{ fetchpriority: "high" }}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
                />
              </div>
            </div>
          </header>

          <div className="bg-bone py-16 text-helmet sm:py-20">
            <div className="wrap">
              <div className="mx-auto max-w-[44rem] space-y-6 text-[18px] leading-[1.75] text-graphite">
                {post.body.map((b, i) => <BlockView key={i} b={b} />)}
              </div>

              <aside className="mx-auto mt-16 max-w-[44rem] border-t-2 border-helmet pt-10" aria-label={t.asideAria}>
                <SealLabel left className="text-steel-deep">{t.asideLabel}</SealLabel>
                <p className="mt-4 font-display text-[34px] font-semibold leading-[1.02] sm:text-[42px]">
                  {t.asideTitle[0]} <span className="grifo">{t.asideTitle[1]}</span>
                </p>
                <p className="lead mt-4 text-steel-deep">{t.asideLead}</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a href={`${home}#agendar`} onClick={() => track("cta_click", { location: "post", post: post.slug })} className="btn-primary">
                    {t.asideCta(TRIAL_LABEL)} <Arrow />
                  </a>
                  <a href={WA_DEFAULT} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { location: "post", post: post.slug })} className="btn-ghost-light">
                    <WhatsIcon /> {ui.whatsappTalk}
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </article>

        <section aria-labelledby="leia-tambem" className="border-t border-linelight bg-bone pb-20 text-helmet sm:pb-28">
          <div className="wrap pt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="leia-tambem" className="font-display text-[34px] font-semibold leading-none sm:text-[44px]">{t.related}</h2>
              <a href={blog} className="inline-flex min-h-[44px] items-center gap-2 font-display text-[16px] font-medium uppercase tracking-[0.06em] text-helmet underline decoration-crest decoration-2 underline-offset-8 transition-colors hover:text-steel-deep">
                {t.allPosts} <Arrow />
              </a>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};
