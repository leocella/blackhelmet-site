import type { ReactNode } from "react";
import { useLocale, type Locale } from "./locale";

// Textos de interface (títulos de seção, botões, formulário, rodapé) nos dois idiomas.
// Os fatos (turmas, títulos, horários, FAQ) ficam em content/site.ts e content/site.en.ts.
// Títulos com destaque vêm em partes: [antes, destaque, depois].

const strong = (s: string) => <strong className="text-ring">{s}</strong>;

const pt = {
  skipToContent: "Pular para o conteúdo",
  whatsappTalk: "Falar no WhatsApp",
  lang: { label: "Idioma", switchTo: "Ver o site em inglês" },

  header: {
    nav: ["Para quem", "Como funciona", "Professor", "Estrutura", "Dúvidas", "Onde fica", "Blog"],
    homeAria: "Black Helmet Team, voltar ao início",
    navAria: "Menu principal",
    whatsappAria: "Falar com a Black Helmet no WhatsApp",
    book: "Agendar aula",
  },

  home: {
    heroLabel: "Blumenau · Garcia · desde 1998",
    heroTitle: ["Jiu-Jitsu em Blumenau.", "Todo mundo começou do", "zero."],
    heroLead: "Turmas para adultos, mulheres e crianças a partir de 5 anos, com o Mauricio Melo, faixa preta 6º grau de Carlos Gracie Jr.",
    heroLead2: ["Você não precisa estar em forma.", "Só precisa aparecer."],
    heroCtaShort: "Agendar aula experimental",
    bookMy: (trial: string) => `Agendar minha ${trial}`,
    heroChecks: ["Sem experiência", "Sem condicionamento", "Sem kimono na primeira aula"],
    stats: { degree: "6º", degreeLabel: "Grau · faixa preta", years: "Anos de tatame", adcc: "Campeão em eventos ADCC", since: "Desde · Blumenau" },

    whoLabel: "Para quem é",
    whoTitle: ["Escolha", "por onde", "você começa."],
    whoLead: "Cada perfil tem ritmo, cuidado e objetivo próprios. Toque no seu e veja como é a sua primeira aula.",

    teamAria: "Equipe Black Helmet",
    teamAlt: "Equipe da Black Helmet com as mãos unidas no tatame. Todo treino tem dois lados. Junto, você evolui.",

    objLabel: "Antes da primeira aula",
    objTitle: ["Parece motivo para não começar.", "Não é."],

    howLabel: "Como funciona",
    howTitle: ["Da mensagem ao tatame em", "4 passos."],
    howCta: "Dar o primeiro passo",

    grapplingAria: "Grappling sem kimono",
    grapplingAlt: "Professor Mauricio Melo e Professor Germano no tatame da Black Helmet. Grappling sem kimono: o kimono sai, o Jiu-Jitsu fica.",

    profLabel: "6º grau · faixa preta",
    profTitle: ["Você aprende com quem", "ainda compete."],
    profLead: (years: number, blackBelt: number) =>
      `O Mauricio Melo é faixa preta de Carlos Gracie Jr., com ${years} anos de Jiu-Jitsu e ${blackBelt} de faixa preta. Em dezembro de 2025 estava no tatame do ADCC Américas, em Buenos Aires. O mesmo preparo que ele leva para o campeonato, ele traz para a sua aula: técnica limpa, correção de perto e respeito pelo seu ritmo.`,
    kidsNote: (
      <>
        As turmas kids ficam com a {strong("Professora Maria Helena")}, graduada faixa preta na Black Helmet, o {strong("Professor Mauricio")} e o{" "}
        {strong("Instrutor Andrews")}. A equipe foi formada pelo próprio Mauricio.
      </>
    ) as ReactNode,

    matAlt: "Mauricio Melo dobrando um kimono no tatame da Black Helmet. O tatame está pronto. Só falta você.",

    structLabel: "Estrutura",
    structTitle: ["Feita para você", "voltar", "amanhã."],

    athleteLabel: "Do tatame ao pódio",
    athleteKicker: "Guerra é preparo.",
    athleteBig: "Legado.",
    athleteLead: (adcc: number) =>
      `Ouro no Europeu IBJJF, bronze no Mundial IBJJF, os dois de kimono, e ${adcc} títulos em eventos ADCC. A disciplina que leva o Mauricio ao pódio é a mesma que você encontra na aula das 17h15 de uma terça qualquer.`,
    athleteCta: "Treinar com o Mauricio",

    faqLabel: "Dúvidas",
    faqTitle: ["Perguntas de quem", "está começando."],
    faqLead: "Não achou a sua? A equipe responde no WhatsApp.",
    faqCta: "Perguntar no WhatsApp",

    beltAlt: "Mãos segurando a ponta de uma faixa preta com os graus, com a turma se alongando no tatame ao fundo. Toda faixa preta já foi branca.",

    bookLabel: "Aula experimental",
    bookTitle: ["Sua primeira aula", "começa aqui."],
    bookLead: "Preencha em 20 segundos. A mensagem abre pronta no WhatsApp e a equipe responde com os horários da sua turma.",
    whereTitle: "Onde fica",
    country: "",
    directions: "Como chegar",
    directionsAria: (address: string) => `Como chegar: ${address}`,
    hoursTitle: "Horário de funcionamento",
    hoursNote: "A grade de cada turma vai pelo WhatsApp quando você agenda.",

    blogLabel: "Do blog",
    blogTitle: ["Direto do", "tatame."],
    blogAll: "Ver todos os posts",
  },

  audienceTabsAria: "Escolha seu perfil",

  sponsors: {
    label: "Patrocinadores",
    title: ["Quem veste a camisa", "da equipe."],
    lead: "As marcas que estão na camisa do Mauricio e apoiam a equipe da Black Helmet.",
    newTab: (name: string) => `${name} (abre em nova aba)`,
  },

  form: {
    periods: ["Almoço (11h45)", "Noite (a partir das 17h15)", "Tanto faz"],
    errName: "Escreva seu nome para a equipe saber com quem fala.",
    errPhone: "Confira o WhatsApp com DDD, por exemplo (47) 99999-9999.",
    msgHello: (trial: string) => `Olá! Quero agendar uma ${trial} na Black Helmet.`,
    msgName: "Nome",
    msgProfile: "Perfil",
    msgPeriod: "Melhor período",
    msgKids: "Kids (para meu filho ou filha)",
    doneTitle: (first: string) => `Pronto, ${first}.`,
    doneText: (
      <>Sua mensagem abriu no WhatsApp com tudo preenchido. É só tocar em {strong("enviar")} que a equipe responde com os horários da turma.</>
    ) as ReactNode,
    retry: "Não abriu? Toque aqui",
    audienceLegend: "Para quem é a aula?",
    kidsChip: "Criança",
    nameLabel: "Seu nome",
    phonePlaceholder: "(47) 99999-9999",
    periodLegend: "Melhor período",
    submit: "Agendar pelo WhatsApp",
    note: "Abre o WhatsApp com sua mensagem pronta. Sem compromisso.",
  },

  photoFallback: { kids: "Kids · a partir de 5 anos", turma: "Turma · Black Helmet", atleta: "Buenos Aires · dez/2025", professor: "Professor desde 1998" },

  footer: {
    tagline: "Black Helmet Team · Jiu-Jitsu em Blumenau desde 1998",
    privacy: "Privacidade",
    by: "por",
  },

  mobileBar: { cta: "Agendar aula experimental" },

  consent: { text: "Cookies de medição para melhorar o site.", details: "Detalhes", decline: "Recusar", accept: "Aceitar" },

  video: { watch: (title: string) => `Assistir ao vídeo: ${title}` },

  blog: {
    breadcrumbAria: "Você está em",
    home: "Início",
    label: "Blog · Black Helmet",
    title: ["Técnica, competição e", "vida de tatame."],
    lead: "Posições explicadas pelo Mauricio Melo, os bastidores do ADCC, as graduações da equipe e o que o Jiu-Jitsu ensina para adultos e crianças.",
    note: "",
    cta: "Agendar aula experimental",
    readPost: "Ler post",
    readTime: (min: number) => `${min} min de leitura`,
    asideAria: "Agendar aula",
    asideLabel: "Aula experimental",
    asideTitle: ["Treine com o Mauricio Melo,", "em Blumenau."],
    asideLead: "Turmas para adultos de todas as idades, mulheres e kids a partir de 5 anos, no bairro Garcia. Você não precisa estar em forma para começar.",
    asideCta: (trial: string) => `Agendar ${trial}`,
    related: "Leia também",
    allPosts: "Todos os posts",
    categories: { Competição: "Competição", Técnica: "Técnica", Academia: "Academia", Kids: "Kids", Filosofia: "Filosofia" },
    months: ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"],
    date: (d: number, month: string, y: number) => `${d} de ${month} de ${y}`,
  },

  privacy: { backAria: "Voltar ao início", title: "Política de privacidade", back: "Voltar ao início" },

  links: {
    label: "Blumenau · desde 1998",
    tagline: ["Jiu-Jitsu em Blumenau. Todo mundo começou do", "zero."],
    book: (trial: string) => `Agendar ${trial}`,
    bookSub: "Direto no WhatsApp da equipe",
    site: "Conhecer a academia",
    siteSub: "Turmas, professores e horários",
    route: "Como chegar",
    routeSub: "Rota pelo Google Maps",
    addressAria: "Endereço e horários",
  },
};

type Ui = typeof pt;

const en: Ui = {
  skipToContent: "Skip to content",
  whatsappTalk: "Chat on WhatsApp",
  lang: { label: "Language", switchTo: "Ver o site em português" },

  header: {
    nav: ["Who it's for", "How it works", "Instructor", "Facilities", "FAQ", "Location", "Blog"],
    homeAria: "Black Helmet Team, back to home",
    navAria: "Main menu",
    whatsappAria: "Message Black Helmet on WhatsApp",
    book: "Book a class",
  },

  home: {
    heroLabel: "Blumenau · Garcia · since 1998",
    heroTitle: ["Jiu-Jitsu in Blumenau.", "Everyone started from", "zero."],
    heroLead: "Classes for adults, women and kids from age 5, with Mauricio Melo, a 6th-degree black belt under Carlos Gracie Jr.",
    heroLead2: ["You don't need to be in shape.", "You just need to show up."],
    heroCtaShort: "Book a trial class",
    bookMy: (trial: string) => `Book my ${trial}`,
    heroChecks: ["No experience", "No conditioning", "No gi for your first class"],
    stats: { degree: "6th", degreeLabel: "Degree · black belt", years: "Years on the mat", adcc: "Champion at ADCC events", since: "Since · Blumenau" },

    whoLabel: "Who it's for",
    whoTitle: ["Choose", "where", "you start."],
    whoLead: "Each profile has its own pace, care and goals. Tap yours and see what your first class looks like.",

    teamAria: "The Black Helmet team",
    teamAlt: "The Black Helmet team with hands joined on the mat. Every training session has two sides. Together, you grow.",

    objLabel: "Before your first class",
    objTitle: ["Sounds like a reason not to start.", "It isn't."],

    howLabel: "How it works",
    howTitle: ["From message to mat in", "4 steps."],
    howCta: "Take the first step",

    grapplingAria: "No-gi grappling",
    grapplingAlt: "Professor Mauricio Melo and Professor Germano on the Black Helmet mat. No-gi grappling: the gi comes off, the Jiu-Jitsu stays.",

    profLabel: "6th degree · black belt",
    profTitle: ["You learn from someone who", "still competes."],
    profLead: (years: number, blackBelt: number) =>
      `Mauricio Melo is a black belt under Carlos Gracie Jr., with ${years} years of Jiu-Jitsu and ${blackBelt} as a black belt. In December 2025 he was on the mat at ADCC Americas, in Buenos Aires. The same preparation he takes to competition, he brings to your class: clean technique, close corrections and respect for your pace.`,
    kidsNote: (
      <>
        The kids classes are led by {strong("Professor Maria Helena")}, who earned her black belt at Black Helmet, {strong("Professor Mauricio")} and{" "}
        {strong("Instructor Andrews")}. Mauricio trained the team himself.
      </>
    ),

    matAlt: "Mauricio Melo folding a gi on the Black Helmet mat. The mat is ready. All that's missing is you.",

    structLabel: "Facilities",
    structTitle: ["Built for you to", "come back", "tomorrow."],

    athleteLabel: "From the mat to the podium",
    athleteKicker: "War is preparation.",
    athleteBig: "Legacy.",
    athleteLead: (adcc: number) =>
      `Gold at the IBJJF European Championship and bronze at the IBJJF World Championship, both in the gi, plus ${adcc} titles at ADCC events. The discipline that takes Mauricio to the podium is the same one you'll find in the 5:15 pm class on any given Tuesday.`,
    athleteCta: "Train with Mauricio",

    faqLabel: "FAQ",
    faqTitle: ["Questions from people", "just starting out."],
    faqLead: "Didn't find yours? The team answers on WhatsApp.",
    faqCta: "Ask on WhatsApp",

    beltAlt: "Hands holding the end of a black belt with its degree stripes, with the class stretching on the mat in the background. Every black belt was once a white belt.",

    bookLabel: "Trial class",
    bookTitle: ["Your first class", "starts here."],
    bookLead: "It takes 20 seconds. The message opens ready to send on WhatsApp, and the team replies with the times for your class.",
    whereTitle: "Where we are",
    country: "Brazil",
    directions: "Get directions",
    directionsAria: (address: string) => `Get directions: ${address}`,
    hoursTitle: "Opening hours",
    hoursNote: "The schedule for each class is sent on WhatsApp when you book.",

    blogLabel: "From the blog",
    blogTitle: ["Straight from the", "mat."],
    blogAll: "See all posts",
  },

  audienceTabsAria: "Choose your profile",

  sponsors: {
    label: "Sponsors",
    title: ["On the shirt,", "behind the team."],
    lead: "The brands on Mauricio's shirt that support the Black Helmet team.",
    newTab: (name: string) => `${name} (opens in a new tab)`,
  },

  form: {
    periods: ["Lunchtime (11:45 am)", "Evening (from 5:15 pm)", "Either"],
    errName: "Enter your name so the team knows who they're talking to.",
    errPhone: "Check your WhatsApp number, with the country code, e.g. +1 555 123 4567.",
    msgHello: (trial: string) => `Hi! I'd like to book a ${trial} at Black Helmet.`,
    msgName: "Name",
    msgProfile: "Profile",
    msgPeriod: "Best time",
    msgKids: "Kids (for my son or daughter)",
    doneTitle: (first: string) => `All set, ${first}.`,
    doneText: <>Your message opened in WhatsApp with everything filled in. Just tap {strong("send")} and the team will reply with the class times.</>,
    retry: "Didn't open? Tap here",
    audienceLegend: "Who is the class for?",
    kidsChip: "Child",
    nameLabel: "Your name",
    phonePlaceholder: "+1 555 123 4567",
    periodLegend: "Best time",
    submit: "Book on WhatsApp",
    note: "Opens WhatsApp with your message ready. No commitment.",
  },

  photoFallback: { kids: "Kids · from age 5", turma: "Class · Black Helmet", atleta: "Buenos Aires · Dec 2025", professor: "Teaching since 1998" },

  footer: {
    tagline: "Black Helmet Team · Jiu-Jitsu in Blumenau since 1998",
    privacy: "Privacy",
    by: "by",
  },

  mobileBar: { cta: "Book a trial class" },

  consent: { text: "Analytics cookies to improve the site.", details: "Details", decline: "Decline", accept: "Accept" },

  video: { watch: (title: string) => `Watch the video: ${title}` },

  blog: {
    breadcrumbAria: "You are here",
    home: "Home",
    label: "Blog · Black Helmet",
    title: ["Technique, competition and", "life on the mat."],
    lead: "Positions explained by Mauricio Melo, behind the scenes at ADCC, the team's promotions and what Jiu-Jitsu teaches adults and kids.",
    note: "Translated from Portuguese. The videos are in Portuguese.",
    cta: "Book a trial class",
    readPost: "Read post",
    readTime: (min: number) => `${min} min read`,
    asideAria: "Book a class",
    asideLabel: "Trial class",
    asideTitle: ["Train with Mauricio Melo", "in Blumenau."],
    asideLead: "Classes for adults of all ages, women and kids from age 5, in the Garcia neighborhood. You don't need to be in shape to start.",
    asideCta: (trial: string) => `Book a ${trial}`,
    related: "Read next",
    allPosts: "All posts",
    categories: { Competição: "Competition", Técnica: "Technique", Academia: "Academy", Kids: "Kids", Filosofia: "Philosophy" },
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    date: (d: number, month: string, y: number) => `${month} ${d}, ${y}`,
  },

  privacy: { backAria: "Back to home", title: "Privacy policy", back: "Back to home" },

  links: {
    label: "Blumenau · since 1998",
    tagline: ["Jiu-Jitsu in Blumenau. Everyone started from", "zero."],
    book: (trial: string) => `Book a ${trial}`,
    bookSub: "Straight to the team's WhatsApp",
    site: "Explore the academy",
    siteSub: "Classes, instructors and hours",
    route: "Get directions",
    routeSub: "Route on Google Maps",
    addressAria: "Address and hours",
  },
};

const UI: Record<Locale, Ui> = { pt, en };
export const ui = (locale: Locale) => UI[locale];
export const useUi = () => ui(useLocale().locale);

/** Data por extenso no idioma: "7 de janeiro de 2026" / "January 7, 2026". */
export const formatDate = (iso: string, locale: Locale) => {
  const [y, m, d] = iso.split("-").map(Number);
  const b = UI[locale].blog;
  return b.date(d, b.months[m - 1], y);
};
