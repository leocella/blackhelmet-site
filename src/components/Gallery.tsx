import { useCallback, useEffect, useMemo, useRef, useState, type Dispatch, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent, type SetStateAction } from "react";
import { createPortal } from "react-dom";
import { GALLERY, GALLERY_CATEGORIES, TRIAL_LABEL, type GalleryCategory } from "@/content/site";
import { track } from "@/lib/track";
import { Arrow } from "./ui";

type Photo = (typeof GALLERY)[number];
type Filter = "todas" | GalleryCategory;

/** Fotos visíveis antes de "Ver mais": fecham 3 linhas inteiras na grade de 4 colunas (ver a ordem em GALLERY). */
const INITIAL = 8;

const thumb = (p: Photo) => `/img/galeria/${p.slug}-640.webp`;
const full = (p: Photo) => `/img/galeria/${p.slug}.webp`;
const wide = (p: Photo) => p.width > p.height;
const pad = (n: number) => String(n).padStart(2, "0");
/** Classes fixas (o Tailwind só gera o que aparece escrito no código). */
const LG_SPAN = ["", "lg:col-span-1", "lg:col-span-2", "lg:col-span-3"];

const Chevron = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} strokeLinecap="square" />
  </svg>
);

const Expand = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" strokeLinecap="square" />
  </svg>
);

export const Gallery = () => {
  const [filter, setFilter] = useState<Filter>("todas");
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);

  const list = useMemo(() => (filter === "todas" ? GALLERY : GALLERY.filter((p) => p.cat === filter)), [filter]);
  const shown = filter === "todas" && !expanded ? list.slice(0, INITIAL) : list;
  const hiddenCount = list.length - shown.length;
  tiles.current.length = shown.length;
  // Espaço que sobra na última linha (horizontal = 2 unidades, vertical = 1): vira um convite para a aula, sem buraco na grade.
  const units = shown.reduce((sum, p) => sum + (wide(p) ? 2 : 1), 0);
  const restLg = (4 - (units % 4)) % 4;
  const restSm = units % 2;
  const showInvite = hiddenCount === 0 && (restLg > 0 || restSm > 0);

  const chips: { id: Filter; label: string; count: number }[] = [
    { id: "todas", label: "Todas", count: GALLERY.length },
    ...GALLERY_CATEGORIES.map((c) => ({ id: c.id, label: c.label, count: GALLERY.filter((p) => p.cat === c.id).length })),
  ];

  const pick = (id: Filter) => {
    setFilter(id);
    track("gallery_filter", { filter: id });
  };

  // Ao fechar, a grade mostra a foto em que a pessoa parou (abre o "Ver mais" se for preciso) e devolve o foco a ela.
  const close = useCallback(() => {
    const i = open;
    setOpen(null);
    if (i === null) return;
    if (i >= shown.length) setExpanded(true);
    requestAnimationFrame(() => tiles.current[i]?.focus({ preventScroll: false }));
  }, [open, shown.length]);

  return (
    <div>
      <div role="group" aria-label="Filtrar fotos" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        {chips.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={filter === c.id}
            onClick={() => pick(c.id)}
            className={`flex min-h-[48px] shrink-0 items-center gap-2 rounded-full border-2 px-5 font-display text-[16px] font-medium uppercase tracking-[0.06em] transition-colors duration-200 ${
              filter === c.id ? "border-ring bg-ring text-helmet" : "border-graphite text-steel hover:border-ring hover:text-ring"
            }`}
          >
            {c.label}
            <span className={`text-[13px] ${filter === c.id ? "text-helmet/60" : "text-steel-mid"}`}>{c.count}</span>
          </button>
        ))}
      </div>

      {/* Horizontal ocupa 2 colunas e vertical 1: todas as fotos de uma linha ficam com a mesma altura. */}
      <ul key={filter} className="mt-8 grid grid-flow-dense grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {shown.map((p, i) => (
          <li key={p.slug} className={`gallery-in self-stretch justify-self-stretch ${wide(p) ? "col-span-2 aspect-[4/3]" : "aspect-[2/3]"}`} style={{ animationDelay: `${Math.min(i, 10) * 45}ms` }}>
            <button
              ref={(el) => (tiles.current[i] = el)}
              type="button"
              onClick={() => { setOpen(i); track("gallery_open", { photo: p.slug, filter }); }}
              aria-label={`Ver em tela cheia: ${p.alt}`}
              className="group relative block h-full w-full cursor-zoom-in overflow-hidden bg-helmet-2"
            >
              <img
                src={thumb(p)}
                alt={p.alt}
                width={wide(p) ? 640 : 425}
                height={wide(p) ? 425 : 640}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-helmet/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
              <span className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-2 place-items-center bg-crest text-helmet opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100" aria-hidden="true">
                <Expand />
              </span>
            </button>
          </li>
        ))}
        {showInvite && (
          <li className={`gallery-in min-w-0 self-stretch justify-self-stretch ${restSm ? "aspect-[2/3] lg:aspect-auto" : "hidden lg:block"} ${LG_SPAN[restLg]}`}>
            <div className="grain relative flex h-full flex-col justify-end gap-4 overflow-hidden border border-graphite bg-helmet-2 p-3 sm:p-6 lg:gap-6 lg:p-10">
              <img src="/img/capacete.webp" alt="" width={638} height={766} loading="lazy" decoding="async" className="pointer-events-none absolute -right-6 -top-4 w-24 opacity-[0.12] lg:right-10 lg:top-1/2 lg:w-44 lg:-translate-y-1/2 lg:opacity-[0.16]" />
              <p className="relative font-display text-[26px] font-semibold leading-[1] sm:text-[34px] lg:text-[60px]">
                A próxima foto <span className="text-crest">é sua.</span>
              </p>
              <p className="relative hidden max-w-md text-[16px] leading-relaxed text-steel lg:block">
                A {TRIAL_LABEL} é feita para quem nunca pisou num tatame. Você só precisa aparecer.
              </p>
              <a href="#agendar" onClick={() => track("cta_click", { location: "gallery" })} className="btn-primary relative !min-h-[44px] w-full whitespace-nowrap !px-3 !text-[13px] sm:!min-h-[52px] sm:!px-7 sm:!text-[17px] lg:w-auto lg:self-start">
                Agendar aula <Arrow />
              </a>
            </div>
          </li>
        )}
      </ul>

      {hiddenCount > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => { setExpanded(true); track("gallery_more"); requestAnimationFrame(() => tiles.current[INITIAL]?.focus({ preventScroll: true })); }}
            className="btn-ghost-dark"
          >
            Ver mais {hiddenCount} fotos
          </button>
        </div>
      )}

      {open !== null && <Lightbox photos={list} index={open} onIndex={setOpen} onClose={close} />}
    </div>
  );
};

const Lightbox = ({ photos, index, onIndex, onClose }: { photos: Photo[]; index: number; onIndex: Dispatch<SetStateAction<number | null>>; onClose: () => void }) => {
  const p = photos[index];
  const n = photos.length;
  const [loaded, setLoaded] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  // Atualização funcional: duas setas seguidas avançam duas fotos, mesmo antes de a tela redesenhar.
  const go = useCallback((dir: number) => onIndex((i) => (i === null ? null : (i + dir + n) % n)), [n, onIndex]);

  useEffect(() => setLoaded(false), [p.slug]);

  // Trava a rolagem da página e foca o botão de fechar enquanto a tela cheia está aberta.
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => { html.style.overflow = prev; };
  }, []);

  // Pré-carrega a anterior e a próxima para a troca ser instantânea.
  useEffect(() => {
    [photos[(index + 1) % n], photos[(index - 1 + n) % n]].forEach((q) => { const img = new Image(); img.src = full(q); });
    strip.current?.querySelector<HTMLElement>(`[data-i="${index}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index, n, photos]);

  const onKey = (e: ReactKeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); onClose(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    else if (e.key === "Tab" && dialog.current) {
      // Mantém o foco dentro da tela cheia.
      const els = Array.from(dialog.current.querySelectorAll<HTMLElement>("button"));
      const first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };

  const onDown = (e: PointerEvent) => { if (e.pointerType !== "mouse") touch.current = { x: e.clientX, y: e.clientY }; };
  const onUp = (e: PointerEvent) => {
    const t = touch.current;
    touch.current = null;
    if (!t) return;
    const dx = e.clientX - t.x, dy = e.clientY - t.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) onClose();
  };

  return createPortal(
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Galeria de fotos da Black Helmet"
      onKeyDown={onKey}
      className="lightbox-in fixed inset-0 z-[100] flex flex-col bg-helmet text-ring"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <p className="font-display text-[18px] font-medium tracking-[0.08em]" aria-live="polite">
          <span className="text-crest">{pad(index + 1)}</span> <span className="text-steel-mid">/ {pad(n)}</span>
        </p>
        <button ref={closeBtn} type="button" onClick={onClose} aria-label="Fechar galeria" className="grid h-12 w-12 place-items-center text-ring transition-colors hover:bg-ring hover:text-helmet">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" strokeLinecap="square" /></svg>
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 touch-pan-y select-none items-center justify-center px-2 sm:px-20"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <div className="relative flex h-full w-full items-center justify-center" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
          {/* A miniatura (já em cache) aparece na hora; a versão grande entra por cima quando carrega. */}
          <img key={`t-${p.slug}`} src={thumb(p)} alt="" aria-hidden="true" className={`absolute max-h-full max-w-full object-contain blur-[2px] transition-opacity duration-300 ${loaded ? "opacity-0" : "opacity-100"}`} style={{ aspectRatio: `${p.width} / ${p.height}` }} />
          <img
            key={p.slug}
            src={full(p)}
            alt={p.alt}
            width={p.width}
            height={p.height}
            onLoad={() => setLoaded(true)}
            draggable={false}
            className={`relative max-h-full max-w-full object-contain shadow-[0_30px_80px_rgba(0,0,0,0.6)] transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
          />
        </div>

        <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="absolute left-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center border border-graphite bg-helmet/70 text-ring transition-colors hover:border-crest hover:bg-crest hover:text-helmet sm:grid">
          <Chevron dir="left" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Próxima foto" className="absolute right-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center border border-graphite bg-helmet/70 text-ring transition-colors hover:border-crest hover:bg-crest hover:text-helmet sm:grid">
          <Chevron dir="right" />
        </button>
      </div>

      <div className="px-4 pb-safe pt-3 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="grid h-12 w-12 shrink-0 place-items-center border border-graphite sm:hidden"><Chevron dir="left" /></button>
          <p className="mx-auto max-w-2xl text-center text-[14px] leading-snug text-steel sm:text-[15px]">{p.alt}</p>
          <button type="button" onClick={() => go(1)} aria-label="Próxima foto" className="grid h-12 w-12 shrink-0 place-items-center border border-graphite sm:hidden"><Chevron dir="right" /></button>
        </div>
        <div ref={strip} className="no-scrollbar mx-auto mt-3 flex max-w-5xl gap-2 overflow-x-auto pb-1">
          {photos.map((q, i) => (
            <button
              key={q.slug}
              type="button"
              data-i={i}
              onClick={() => onIndex(i)}
              aria-label={`Foto ${i + 1} de ${n}`}
              aria-current={i === index ? "true" : undefined}
              className={`relative h-14 shrink-0 overflow-hidden border-2 transition duration-200 sm:h-16 ${wide(q) ? "w-[84px] sm:w-24" : "w-10 sm:w-11"} ${
                i === index ? "border-crest opacity-100" : "border-transparent opacity-40 hover:opacity-90"
              }`}
            >
              <img src={thumb(q)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
};
