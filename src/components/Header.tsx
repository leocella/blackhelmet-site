import { useEffect, useState } from "react";
import { LangSwitch, WhatsIcon } from "./ui";
import { useContent } from "@/i18n/content";
import { useLocale } from "@/i18n/locale";
import { pagePath } from "@/i18n/pages";
import { useUi } from "@/i18n/ui";
import { track } from "@/lib/track";

/** Âncoras das seções da home (os ids são os mesmos nos dois idiomas); o último item é o blog. */
const NAV_TARGETS = ["#para-quem", "#como-funciona", "#professor", "#estrutura", "#duvidas", "#onde", "blog"] as const;

/** onHome=false: links de seção apontam para a home no idioma da página ("/#secao" ou "/en/#secao"). */
export const Header = ({ onHome = true, current: fixedCurrent }: { onHome?: boolean; current?: string }) => {
  const { locale } = useLocale();
  const t = useUi();
  const { WA_DEFAULT } = useContent();
  const NAV = NAV_TARGETS.map((target, i) => ({ href: target === "blog" ? pagePath("blog", locale) : target, label: t.header.nav[i] }));
  const home = pagePath("home", locale);
  const [solid, setSolid] = useState(false);
  const [spy, setSpy] = useState<string | null>(null);
  const current = fixedCurrent ?? spy;
  const link = (href: string) => (href.startsWith("#") && !onHome ? `${home}${href}` : href);

  // Marca no menu a seção que está no meio da tela.
  useEffect(() => {
    if (!onHome || !("IntersectionObserver" in window)) return;
    const els = NAV_TARGETS.filter((h) => h.startsWith("#")).map((h) => document.querySelector<HTMLElement>(h)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setSpy(`#${e.target.id}`); }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid ? "border-b border-graphite/80 bg-helmet/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="wrap flex h-[64px] items-center justify-between gap-4 sm:h-[72px]">
        <a href={onHome ? "#topo" : home} className="flex shrink-0 items-center gap-3" aria-label={t.header.homeAria}>
          <img src="/img/capacete-48.webp" srcSet="/img/capacete-48.webp 1x, /img/capacete-96.webp 2x" width={40} height={48} alt="" decoding="async" className="h-11 w-auto sm:h-12" />
          <span className="hidden whitespace-nowrap font-body text-[13px] font-bold uppercase tracking-[0.14em] sm:block lg:hidden xl:block">Black Helmet</span>
        </a>
        <nav aria-label={t.header.navAria} className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[13px] xl:gap-7 font-medium text-steel">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={link(n.href)}
                  aria-current={current === n.href ? (n.href.startsWith("#") ? "true" : "page") : undefined}
                  className="relative inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-ring aria-[current=true]:text-ring aria-[current=page]:text-ring after:absolute after:inset-x-0 after:bottom-2 after:h-[2px] after:origin-left after:scale-x-0 after:bg-crest after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=true]:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {/* Em telas abaixo de 400px o ícone do WhatsApp sai do header (fica no hero e na barra fixa) para caber o seletor de idioma. */}
        <div className="flex items-center gap-2">
          <LangSwitch />
          <a
            href={WA_DEFAULT}
            target="_blank"
            rel="noopener"
            onClick={() => track("whatsapp_click", { location: "header" })}
            className="hidden h-11 w-11 place-items-center rounded-full border border-ring/30 text-ring transition hover:border-crest hover:text-crest min-[400px]:grid"
            aria-label={t.header.whatsappAria}
          >
            <WhatsIcon />
          </a>
          <a href={link("#agendar")} onClick={() => track("cta_click", { location: "header" })} className="btn-primary !min-h-[44px] whitespace-nowrap !px-5 !text-[15px]">
            {t.header.book}
          </a>
        </div>
      </div>
    </header>
  );
};
