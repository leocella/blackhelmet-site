import { Selo } from "@/components/ui";

// Uma única 404 (404.html) atende os dois idiomas: o texto vem em português e em inglês.
export const NotFound = () => (
  <main className="grid min-h-screen place-items-center bg-helmet px-6 text-center">
    <div>
      <Selo size={120} eager className="mx-auto" />
      <h1 className="mt-8 font-display text-[48px] font-semibold leading-none">Essa página saiu do tatame.</h1>
      <p className="lead mt-4 text-steel">Volte para o início e agende sua aula.</p>
      <p lang="en" className="mt-6 text-[15px] text-steel-mid">This page left the mat. Head back home and book your class.</p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a href="/" className="btn-primary">Ir para o início</a>
        <a href="/en/" lang="en" className="btn-ghost-dark">English home</a>
      </div>
    </div>
  </main>
);
