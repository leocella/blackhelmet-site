import { SPONSORS } from "@/content/site";
import { track } from "@/lib/track";
import { SealLabel } from "./ui";

/**
 * Faixa de patrocinadores, logo depois da galeria (as marcas aparecem nas camisas das fotos).
 * Com poucas marcas, uma faixa fixa dá mais peso a cada uma do que uma esteira repetindo os mesmos logos.
 * Logos em cores oficiais; em telas com mouse ficam em cinza até a pessoa passar o mouse (ver .sponsor no index.css).
 */
export const Sponsors = () => (
  <section aria-labelledby="patrocinadores-titulo" className="border-y border-graphite bg-helmet-2 py-14 sm:py-16">
    <div className="wrap grid items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
      <div className="reveal">
        <SealLabel left className="text-steel">Patrocinadores</SealLabel>
        <h2 id="patrocinadores-titulo" className="mt-4 font-display text-[30px] font-semibold leading-[1.02] sm:text-[38px]">
          Quem está no kimono <span className="block text-crest">da equipe.</span>
        </h2>
      </div>
      <ul className="reveal grid gap-px bg-graphite sm:grid-cols-2">
        {SPONSORS.map((s) => (
          <li key={s.name} className="bg-helmet-2">
            <a
              href={s.url}
              target="_blank"
              rel="noopener sponsored"
              onClick={() => track("sponsor_click", { sponsor: s.name })}
              aria-label={`${s.name} (abre em nova aba)`}
              className="sponsor group relative grid min-h-[120px] place-items-center px-6 py-8 transition-colors duration-300 hover:bg-helmet sm:min-h-[150px]"
            >
              <img src={s.logo} alt={s.name} width={s.width} height={s.height} loading="lazy" decoding="async" className={`sponsor-logo h-auto w-full ${s.size}`} />
              <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-crest transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
