import { SPONSORS } from "@/content/site";
import { useContent } from "@/i18n/content";
import { useUi } from "@/i18n/ui";
import { track } from "@/lib/track";
import { SealLabel } from "./ui";

/**
 * Patrocinadores, entre Estrutura e Legado: a foto do Mauricio com as marcas na camisa ao lado dos logos.
 * Com poucas marcas, logos fixos dão mais peso a cada uma do que uma esteira repetindo os mesmos logos.
 * Logos em cores oficiais; em telas com mouse ficam em cinza até a pessoa passar o mouse (ver .sponsor no index.css).
 */
export const Sponsors = () => {
  const { SPONSORS_PHOTO } = useContent();
  const t = useUi().sponsors;
  return (
  <section aria-labelledby="patrocinadores-titulo" className="grain relative overflow-hidden border-y border-graphite bg-helmet-2 py-16 sm:py-24">
    <div className="wrap relative grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      {/* Foto inteira, sem recorte: as três marcas da camisa ficam visíveis e a etiqueta cai na faixa escura abaixo da OSS Growth. */}
      <figure className="reveal relative mx-auto w-full max-w-[400px] lg:mx-0">
        <div className="relative aspect-[874/1600] overflow-hidden bg-helmet">
          <img
            src={SPONSORS_PHOTO.src}
            alt={SPONSORS_PHOTO.alt}
            width={SPONSORS_PHOTO.width}
            height={SPONSORS_PHOTO.height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <figcaption className="absolute -bottom-5 left-6 bg-crest px-5 py-3 font-display text-[18px] font-semibold uppercase tracking-[0.06em] text-helmet">
          Mauricio Melo
        </figcaption>
      </figure>

      <div className="reveal">
        <SealLabel left className="text-steel">{t.label}</SealLabel>
        <h2 id="patrocinadores-titulo" className="h-section mt-5">
          {t.title[0]} <span className="block text-crest">{t.title[1]}</span>
        </h2>
        <p className="lead mt-5 max-w-xl text-steel">
          {t.lead}
        </p>
        <ul className="mt-10 grid gap-px bg-graphite sm:grid-cols-2">
          {SPONSORS.map((s) => (
            <li key={s.name} className="bg-helmet-2">
              <a
                href={s.url}
                target="_blank"
                rel="noopener sponsored"
                onClick={() => track("sponsor_click", { sponsor: s.name })}
                aria-label={t.newTab(s.name)}
                className="sponsor group relative grid min-h-[120px] place-items-center px-6 py-8 transition-colors duration-300 hover:bg-helmet sm:min-h-[150px]"
              >
                <img src={s.logo} alt={s.name} width={s.width} height={s.height} loading="lazy" decoding="async" className={`sponsor-logo h-auto w-full ${s.size}`} />
                <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-crest transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
  );
};
