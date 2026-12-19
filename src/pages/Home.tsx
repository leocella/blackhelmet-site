import { useState } from "react";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { AudienceTabs } from "@/components/AudienceTabs";
import { LeadForm } from "@/components/LeadForm";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Sponsors } from "@/components/Sponsors";
import { PostCard } from "@/components/PostCard";
import { postsByDate } from "@/content/posts";
import { Arrow, Check, PhotoSlot, RingStat, SealLabel, TitleTicker, WhatsIcon } from "@/components/ui";
import {
  ADCC_TITLES, ADDRESS, ADDRESS_LINE, YEARS_BLACK_BELT, YEARS_JIU_JITSU, MAPS_URL, WHATSAPP_NUMBER,
} from "@/content/site";
import { useContent } from "@/i18n/content";
import { useLocale } from "@/i18n/locale";
import { pagePath } from "@/i18n/pages";
import { useUi } from "@/i18n/ui";
import { track } from "@/lib/track";
import { useReveal } from "@/lib/useReveal";

export const Home = () => {
  const { locale } = useLocale();
  const { AUDIENCES, HOURS, OBJECTIONS, PHONE_DISPLAY, STEPS, STRUCTURE, TITLES, TRIAL_LABEL, WA_DEFAULT } = useContent();
  const ui = useUi();
  const t = ui.home;
  const [audience, setAudience] = useState(AUDIENCES[0].formValue);
  useReveal();

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-crest focus:px-4 focus:py-2 focus:text-helmet">
        {ui.skipToContent}
      </a>
      <Header />
      <main id="conteudo">
        {/* HERO */}
        <section id="topo" className="grain relative overflow-hidden bg-helmet pb-14 pt-[104px] sm:pb-20 sm:pt-[132px]">
          <div aria-hidden="true" className="pointer-events-none absolute -right-[30%] top-[6%] w-[110%] max-w-[760px] opacity-[0.16] sm:-right-[8%] sm:w-[62%] sm:opacity-[0.22] lg:-right-[4%] lg:top-[12%] lg:w-[40%] lg:opacity-100">
            <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full">
              <circle cx="300" cy="300" r="286" fill="none" stroke="#f2f8f8" strokeOpacity=".5" strokeWidth="2" className="ring-draw" />
              <circle cx="300" cy="300" r="250" fill="none" stroke="#f2f8f8" strokeOpacity=".12" strokeWidth="1" />
            </svg>
            <div className="relative aspect-square">
              <div className="absolute inset-[14%] rounded-full bg-[radial-gradient(closest-side,rgba(204,216,224,0.16),transparent)]" />
              <img src="/img/capacete.webp" alt="" width={638} height={766} {...{ fetchpriority: "high" }} className="absolute left-1/2 top-1/2 w-[52%] -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="wrap relative">
            <SealLabel left className="rise text-steel">{t.heroLabel}</SealLabel>
            <h1 className="rise mt-6 max-w-[15ch] font-display text-[50px] font-semibold leading-[0.92] sm:text-[80px] lg:text-[92px] xl:text-[100px]" style={{ animationDelay: ".08s" }}>
              {t.heroTitle[0]} <span className="font-light text-ring/90">{t.heroTitle[1]}</span> <span className="text-crest">{t.heroTitle[2]}</span>
            </h1>
            <p className="rise lead mt-7 max-w-[40rem] text-ring/90" style={{ animationDelay: ".16s" }}>
              {t.heroLead} {t.heroLead2[0]} <em className="font-medium text-steel">{t.heroLead2[1]}</em>
            </p>
            <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: ".24s" }}>
              <a href="#agendar" onClick={() => track("cta_click", { location: "hero" })} className="btn-primary !min-h-[58px] !text-[18px]">
                <span className="sm:hidden">{t.heroCtaShort}</span><span className="hidden sm:inline">{t.bookMy(TRIAL_LABEL)}</span> <Arrow className="h-5 w-5" />
              </a>
              <a href={WA_DEFAULT} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { location: "hero" })} className="btn-ghost-dark !min-h-[58px]">
                <WhatsIcon /> {ui.whatsappTalk}
              </a>
            </div>
            <ul className="rise mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium text-steel" style={{ animationDelay: ".32s" }}>
              {t.heroChecks.map((c) => (
                <li key={c} className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-crest" aria-hidden="true" />{c}</li>
              ))}
            </ul>

            <div className="mt-14 grid grid-cols-2 gap-y-8 border-t border-graphite pt-10 sm:mt-20 sm:grid-cols-4">
              <RingStat value={t.stats.degree} label={t.stats.degreeLabel} />
              <RingStat value={String(YEARS_JIU_JITSU)} label={t.stats.years} />
              <RingStat value={`${ADCC_TITLES}x`} label={t.stats.adcc} />
              <RingStat value="1998" label={t.stats.since} />
            </div>
          </div>
        </section>

        <TitleTicker />

        {/* PARA QUEM */}
        <section id="para-quem" className="bg-bone py-20 text-helmet sm:py-28">
          <div className="wrap">
            <div className="reveal max-w-3xl">
              <SealLabel left className="text-steel-deep">{t.whoLabel}</SealLabel>
              <h2 className="h-section mt-5">
                {t.whoTitle[0]} <span className="grifo">{t.whoTitle[1]}</span> {t.whoTitle[2]}
              </h2>
              <p className="lead mt-5 text-steel-deep">{t.whoLead}</p>
            </div>
            <div className="reveal mt-10">
              <AudienceTabs onPick={setAudience} />
            </div>
          </div>
        </section>

        {/* EQUIPE: TODO TREINO TEM DOIS LADOS (o texto está gravado na imagem) */}
        <section aria-label={t.teamAria} className="bg-helmet py-14 min-[769px]:py-24">
          <picture>
            <source media="(max-width: 768px)" srcSet="/img/black-helmet-equipe-vertical.webp" type="image/webp" />
            <source srcSet="/img/black-helmet-equipe-banner.webp" type="image/webp" />
            <source media="(max-width: 768px)" srcSet="/img/black-helmet-equipe-vertical.jpg" />
            <img
              src="/img/black-helmet-equipe-banner.jpg"
              alt={t.teamAlt}
              width={2880} height={1350} loading="lazy" decoding="async"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </picture>
        </section>

        {/* OBJEÇÕES */}
        <section className="grain relative bg-helmet py-20 sm:py-28">
          <div className="wrap relative">
            <div className="reveal max-w-3xl">
              <SealLabel left className="text-steel">{t.objLabel}</SealLabel>
              <h2 className="h-section mt-5">
                {t.objTitle[0]} <span className="text-crest">{t.objTitle[1]}</span>
              </h2>
            </div>
            <div className="mt-12 grid gap-px bg-graphite sm:grid-cols-2">
              {OBJECTIONS.map((o, i) => (
                <div key={o.q} className="reveal group relative bg-helmet p-7 transition-colors duration-300 hover:bg-helmet-2 sm:p-9" style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-crest transition-transform duration-300 group-hover:scale-y-100" aria-hidden="true" />
                  <p className="font-display text-[26px] font-medium leading-tight text-ring">“{o.q}”</p>
                  <p className="lead mt-3 text-steel">{o.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section id="como-funciona" className="bg-bone py-20 text-helmet sm:py-28">
          <div className="wrap">
            <div className="reveal max-w-3xl">
              <SealLabel left className="text-steel-deep">{t.howLabel}</SealLabel>
              <h2 className="h-section mt-5">{t.howTitle[0]} <span className="grifo">{t.howTitle[1]}</span></h2>
            </div>
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {STEPS.map((s, i) => (
                <li key={s.n} className="reveal border-t-2 border-helmet pt-6" style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="grid h-11 w-11 place-items-center bg-crest font-display text-[22px] font-semibold text-helmet">{s.n}</span>
                  <h3 className="mt-5 font-display text-[26px] font-semibold leading-tight">{s.title}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-steel-deep">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="reveal mt-12">
              <a href="#agendar" onClick={() => track("cta_click", { location: "steps" })} className="btn-primary w-full sm:w-auto">
                {t.howCta} <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* GRAPPLING: O KIMONO SAI, O JIU-JITSU FICA (o texto está gravado na imagem) */}
        <section aria-label={t.grapplingAria} className="bg-helmet py-14 min-[769px]:py-24">
          <picture>
            <source media="(max-width: 768px)" srcSet="/img/black-helmet-grappling-vertical.webp" type="image/webp" />
            <source srcSet="/img/black-helmet-grappling-banner.webp" type="image/webp" />
            <source media="(max-width: 768px)" srcSet="/img/black-helmet-grappling-vertical.jpg" />
            <img
              src="/img/black-helmet-grappling-banner.jpg"
              alt={t.grapplingAlt}
              width={2560} height={1350} loading="lazy" decoding="async"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </picture>
        </section>

        {/* PROFESSOR */}
        <section id="professor" className="grain relative overflow-hidden bg-helmet py-20 sm:py-28">
          <div className="wrap relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="reveal relative">
              <PhotoSlot id="professor" ratio="aspect-[4/5]" />
              <div className="absolute -bottom-6 left-6 bg-crest px-5 py-3 font-display text-[18px] font-semibold uppercase tracking-[0.06em] text-helmet sm:left-8">
                Mauricio Melo
              </div>
            </div>
            <div className="reveal">
              <SealLabel left className="text-steel">{t.profLabel}</SealLabel>
              <h2 className="h-section mt-5">
                {t.profTitle[0]} <span className="text-crest">{t.profTitle[1]}</span>
              </h2>
              <p className="lead mt-6 text-steel">{t.profLead(YEARS_JIU_JITSU, YEARS_BLACK_BELT)}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {TITLES.map((title) => (
                  <li key={title} className="flex gap-3 text-[15px] font-medium text-ring"><Check /> {title}</li>
                ))}
              </ul>
              <p className="mt-8 border-l-2 border-crest pl-4 text-[15px] leading-relaxed text-steel">{t.kidsNote}</p>
            </div>
          </div>
        </section>

        {/* O TATAME ESTÁ PRONTO (o texto está gravado na imagem) */}
        <section className="bg-helmet py-14 min-[769px]:py-24">
          <picture>
            <source media="(max-width: 768px)" srcSet="/img/black-helmet-tatame-vertical.webp" />
            <img
              src="/img/black-helmet-tatame-banner.webp"
              alt={t.matAlt}
              width={2560} height={1350} loading="lazy" decoding="async"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </picture>
        </section>

        {/* ESTRUTURA */}
        <section id="estrutura" className="bg-bone py-20 text-helmet sm:py-28">
          <div className="wrap">
            <div className="reveal max-w-3xl">
              <SealLabel left className="text-steel-deep">{t.structLabel}</SealLabel>
              <h2 className="h-section mt-5">{t.structTitle[0]} <span className="grifo">{t.structTitle[1]}</span> {t.structTitle[2]}</h2>
            </div>
            {/* 5 cards: 2 em cima e 3 embaixo no desktop; no tablet o último ocupa a linha inteira. */}
            <div className="mt-12 grid gap-px bg-linelight sm:grid-cols-2 lg:grid-cols-6">
              {STRUCTURE.map((s, i) => (
                <div
                  key={s.title}
                  className={`reveal group relative bg-bone p-7 transition-colors duration-300 hover:bg-white ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === STRUCTURE.length - 1 && STRUCTURE.length % 2 ? "sm:col-span-2 lg:col-span-2" : ""}`}
                  style={{ transitionDelay: `${(i < 2 ? i : i - 2) * 70}ms` }}
                >
                  <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-helmet transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
                  <span className="font-display text-[15px] font-medium text-steel-deep">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-[24px] font-semibold leading-tight">{s.title}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-steel-deep">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PATROCINADORES */}
        <Sponsors />

        {/* ATLETA */}
        <section className="relative overflow-hidden bg-helmet">
          <div className="grid lg:grid-cols-2">
            <PhotoSlot id="atleta" ratio="aspect-[16/11] lg:aspect-auto lg:min-h-[560px]" />
            <div className="wrap reveal flex flex-col justify-center py-16 lg:max-w-none lg:px-16">
              <SealLabel left className="text-steel">{t.athleteLabel}</SealLabel>
              <h2 className="mt-6">
                <span className="block font-display text-[22px] font-light uppercase tracking-[0.04em] text-ring/80 sm:text-[28px]">{t.athleteKicker}</span>
                <span className="block font-display text-[64px] font-bold uppercase leading-[0.88] text-crest sm:text-[96px]">{t.athleteBig}</span>
              </h2>
              <p className="lead mt-6 max-w-lg text-steel">{t.athleteLead(ADCC_TITLES)}</p>
              <div className="mt-8">
                <a href="#agendar" onClick={() => track("cta_click", { location: "athlete" })} className="btn-ghost-dark w-full sm:w-auto">
                  {t.athleteCta} <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="duvidas" className="bg-bone py-20 text-helmet sm:py-28">
          <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="reveal">
              <SealLabel left className="text-steel-deep">{t.faqLabel}</SealLabel>
              <h2 className="h-section mt-5">{t.faqTitle[0]} <span className="grifo">{t.faqTitle[1]}</span></h2>
              <p className="lead mt-5 text-steel-deep">{t.faqLead}</p>
              <a href={WA_DEFAULT} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { location: "faq" })} className="btn-ghost-light mt-7">
                <WhatsIcon /> {t.faqCta}
              </a>
            </div>
            <div className="reveal"><Faq /></div>
          </div>
        </section>

        {/* TODA FAIXA PRETA JÁ FOI BRANCA (o texto está gravado na imagem) */}
        <section className="bg-helmet pb-14 min-[769px]:pb-20">
          <picture>
            <source media="(max-width: 768px)" srcSet="/img/black-helmet-faixa-vertical.webp" />
            <img
              src="/img/black-helmet-faixa-banner.webp"
              alt={t.beltAlt}
              width={2880} height={1350} loading="lazy" decoding="async"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </picture>
          <div className="wrap mt-8 flex justify-center min-[769px]:mt-12">
            <a href="#agendar" onClick={() => track("cta_click", { location: "faixa" })} className="btn-primary text-center">
              {t.bookMy(TRIAL_LABEL)} <Arrow />
            </a>
          </div>
        </section>

        {/* AGENDAR + ONDE */}
        <section id="agendar" className="grain relative bg-helmet py-20 sm:py-28">
          <div className="wrap relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div className="reveal">
              <SealLabel left className="text-steel">{t.bookLabel}</SealLabel>
              <h2 className="h-section mt-5">
                {t.bookTitle[0]} <span className="text-crest">{t.bookTitle[1]}</span>
              </h2>
              <p className="lead mt-5 max-w-lg text-steel">{t.bookLead}</p>
              <div className="mt-8"><LeadForm audience={audience} onAudience={setAudience} /></div>
            </div>

            <div id="onde" className="reveal flex flex-col gap-8 lg:pt-[132px]">
              <div className="border border-graphite p-6 sm:p-8">
                <h3 className="font-display text-[28px] font-semibold">{t.whereTitle}</h3>
                <address className="lead mt-3 not-italic text-steel">
                  {ADDRESS.street}<br />{ADDRESS.district}, {ADDRESS.city} - {ADDRESS.region}, {ADDRESS.postalCode}
                  {t.country && <><br />{t.country}</>}
                </address>
                <a href={MAPS_URL} target="_blank" rel="noopener" onClick={() => track("maps_click")} className="btn-ghost-dark mt-6 w-full sm:w-auto" aria-label={t.directionsAria(ADDRESS_LINE)}>
                  {t.directions} <Arrow />
                </a>
              </div>
              <div className="border border-graphite p-6 sm:p-8">
                <h3 className="font-display text-[28px] font-semibold">{t.hoursTitle}</h3>
                <dl className="mt-4 divide-y divide-graphite">
                  {HOURS.map((h) => (
                    <div key={h.label} className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-[16px] text-steel">{h.label}</dt>
                      <dd className="whitespace-nowrap font-display text-[19px] font-medium text-ring sm:text-[22px]">{h.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[14px] text-steel-mid">{t.hoursNote}</p>
              </div>
              <a href={`tel:+${WHATSAPP_NUMBER}`} onClick={() => track("phone_click")} className="font-display text-[28px] font-medium text-ring transition hover:text-crest">
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>

        {/* BLOG */}
        <section id="blog" aria-labelledby="blog-titulo" className="bg-bone py-20 text-helmet sm:py-28">
          <div className="wrap">
            <div className="reveal flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <SealLabel left className="text-steel-deep">{t.blogLabel}</SealLabel>
                <h2 id="blog-titulo" className="h-section mt-5">{t.blogTitle[0]} <span className="grifo">{t.blogTitle[1]}</span></h2>
              </div>
              <a href={pagePath("blog", locale)} className="btn-ghost-light">{t.blogAll} <Arrow /></a>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {postsByDate(locale).slice(0, 3).map((p, i) => (
                <div key={p.slug} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}><PostCard post={p} /></div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBar />
    </>
  );
};
