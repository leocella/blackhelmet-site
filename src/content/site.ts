// Fonte única dos fatos da academia. Tudo que aparece na página, no JSON-LD e no llms.txt sai daqui.
// Regra do manual de marca: só títulos e ofertas confirmados. Antes de mudar algo aqui, confirme com o Mauricio.

export const SITE_URL = "https://blackhelmet.com.br";
export const SITE_NAME = "Black Helmet Team";

/** Primeira aula gratuita: confirmado pelo Leo em 07/12/2026. */
export const FREE_TRIAL = true;
export const TRIAL_LABEL = FREE_TRIAL ? "aula experimental gratuita" : "aula experimental";

export const WHATSAPP_NUMBER = "5547999786853";
export const PHONE_DISPLAY = "(47) 99978-6853";
export const INSTAGRAM_URL = "https://instagram.com/blackhelmetteam";
export const YOUTUBE_URL = "https://www.youtube.com/@mauriciocabralmelo";
export const MAPS_URL = "https://www.google.com/maps?cid=11429641102400006549";
export const CNPJ = "31.215.910/0001-15";
export const LEGAL_NAME = "Academia Black Helmet Team";

/** Créditos no rodapé: quem fez o quê. UTM para cada agência medir as visitas vindas daqui. */
const creditUtm = "utm_source=blackhelmet.com.br&utm_medium=referral&utm_campaign=credito_rodape";
export const CREDITS = [
  { role: "Identidade visual", name: "OSS Growth", url: `https://www.ossgrowth.com.br/?${creditUtm}` },
  { role: "Site", name: "Claryon", url: `https://www.claryonautomation.com.br/?${creditUtm}` },
];

/**
 * Patrocinadores da equipe (pedido do Leo em 18/12/2026). Logos oficiais para fundo escuro, em public/img/patrocinadores/.
 * width/height são o viewBox do SVG, para a proporção sair certa; size é a largura máxima do logo na tela, ajustada para as duas
 * marcas terem o mesmo peso visual. O site vai sem UTM para o JSON-LD; o link da página leva a UTM do patrocínio.
 */
const sponsorUtm = "utm_source=blackhelmet.com.br&utm_medium=referral&utm_campaign=patrocinio";
export const SPONSORS = [
  { name: "Claryon Automation", site: "https://www.claryonautomation.com.br/", logo: "/img/patrocinadores/claryon-automation.svg", width: 3289, height: 315, size: "max-w-[260px] sm:max-w-[290px]" },
  { name: "OSS Growth", site: "https://www.ossgrowth.com.br/", logo: "/img/patrocinadores/oss-growth.svg", width: 5762, height: 1000, size: "max-w-[190px] sm:max-w-[220px]" },
].map((s) => ({ ...s, url: `${s.site}?${sponsorUtm}` }));

export const ADDRESS = {
  street: "R. Expedicionário Aleixo Herculano Maba, 50",
  district: "Garcia",
  city: "Blumenau",
  region: "SC",
  postalCode: "89020-150",
};
export const ADDRESS_LINE = `${ADDRESS.street} - ${ADDRESS.district}, ${ADDRESS.city} - ${ADDRESS.region}, ${ADDRESS.postalCode}`;

export const HOURS = [
  // Segunda e quarta abrem mais cedo (confirmado pelo Leo em 27/11/2026).
  { label: "Segunda e quarta", time: "10h às 13h15", days: ["Monday", "Wednesday"], opens: "10:00", closes: "13:15" },
  { label: "Terça, quinta e sexta", time: "11h45 às 13h15", days: ["Tuesday", "Thursday", "Friday"], opens: "11:45", closes: "13:15" },
  { label: "Segunda a quinta", time: "17h15 às 22h", days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "17:15", closes: "22:00" },
];

export const waLink = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
export const WA_DEFAULT = waLink(`Olá! Quero agendar uma ${TRIAL_LABEL} na Black Helmet.`);
/** Mensagem do /links (bio do Instagram): a equipe já sabe de onde a pessoa veio. */
export const WA_INSTAGRAM = waLink(`Olá! Vim pelo Instagram e quero agendar uma ${TRIAL_LABEL} na Black Helmet.`);
/** Rota no Google Maps até a academia (abre o app no celular, saindo da localização da pessoa). */
export const MAPS_ROUTE_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${SITE_NAME}, ${ADDRESS_LINE}`)}&travelmode=driving`;

/** Anos de Jiu-Jitsu e de faixa preta do Mauricio (corrigido para 39 pelo Leo em 25/11/2026). Fonte única: atualize aqui. */
export const YEARS_JIU_JITSU = 39;
export const YEARS_BLACK_BELT = 24;
/** Títulos em eventos ADCC (corrigido para 5 pelo Leo em 27/11/2026). Fonte única: atualize aqui. */
export const ADCC_TITLES = 5;

/** Títulos aprovados no manual de marca (tabela "Títulos: só o que dá para provar"). */
export const TITLES = [
  "Faixa preta 6º grau",
  "Faixa preta de Carlos Gracie Jr.",
  `${YEARS_JIU_JITSU} anos de Jiu-Jitsu, ${YEARS_BLACK_BELT} de faixa preta`,
  "Ouro no Europeu IBJJF (kimono)",
  "Bronze no Mundial IBJJF (kimono)",
  `${ADCC_TITLES}x campeão em eventos ADCC`,
  "Competidor do ADCC Américas (Buenos Aires, dez/2025)",
];

/** Equipe das turmas kids (confirmado pelo Leo em 27/11/2026). */
export const KIDS_TEAM = "a Professora Maria Helena, o Professor Mauricio Melo e o Instrutor Andrews";

export type Audience = {
  id: string;
  tab: string;
  title: string;
  lead: string;
  points: string[];
  cta: string;
  formValue: string;
};

export const AUDIENCES: Audience[] = [
  {
    id: "adulto",
    tab: "Adultos",
    title: "Você não precisa estar em forma para começar.",
    lead:
      "A maioria dos alunos chegou aqui sem nunca ter vestido um kimono. Você começa pelo básico (postura, queda segura, saída de baixo) e treina no seu ritmo, com o professor ajustando cada detalhe.",
    points: ["Turmas do iniciante ao avançado", "O condicionamento vem com o treino, não antes", "Defesa pessoal que funciona na vida real"],
    cta: "Agendar minha aula",
    formValue: "Adulto",
  },
  {
    id: "mulheres",
    tab: "Mulheres",
    title: "Técnica vence força. É para isso que o Jiu-Jitsu existe.",
    lead:
      "Você aprende a sair de situações de risco, ganha confiança e condicionamento num tatame de respeito, com professor acompanhando de perto desde a primeira aula.",
    points: ["Ambiente de respeito e acompanhamento", "Começa pelo básico, no seu ritmo", "Sem experiência e sem condicionamento prévio"],
    cta: "Agendar minha aula",
    formValue: "Mulher",
  },
  {
    id: "kids",
    tab: "Kids",
    title: "Disciplina e confiança, com a energia no lugar certo.",
    lead:
      `Aulas lúdicas e seguras em duas turmas por idade, de 5 a 9 anos e de 10 a 14 anos, com ${KIDS_TEAM}. Você acompanha tudo da sala de espera, com transmissão ao vivo do tatame.`,
    points: ["Turmas de 5 a 9 e de 10 a 14 anos", "Prof. Maria Helena, Prof. Mauricio e Instrutor Andrews", "Sala de espera com transmissão ao vivo"],
    cta: "Agendar aula para meu filho",
    formValue: "Criança",
  },
  {
    id: "particular",
    tab: "Particular",
    title: "Evolução no seu horário, com plano só seu.",
    lead:
      "Aula particular com o Mauricio Melo ou com a equipe, em horário flexível, para quem quer acelerar a técnica, se preparar para competir ou treinar com agenda apertada.",
    points: ["Horário flexível", "Plano montado para o seu objetivo", "Ideal para competição ou agenda apertada"],
    cta: "Quero aula particular",
    formValue: "Aula particular",
  },
];

export const STEPS = [
  { n: "1", title: "Agende", text: "Pelo formulário ou pelo WhatsApp. Você escolhe a turma e o melhor período." },
  { n: "2", title: "Faça a aula experimental", text: "Antes do treino, uma conversa rápida sobre saúde, condicionamento e objetivo. Depois, tatame." },
  { n: "3", title: "Escolha seu plano", text: "A equipe apresenta os planos e você decide com calma, sem pressão." },
  { n: "4", title: "Evolua com acompanhamento", text: "Grade de aulas no app e indicação de aula particular ou mentoria quando fizer sentido." },
];

export const OBJECTIONS = [
  { q: "Nunca treinei luta.", a: "Todo mundo começou do zero. A primeira aula é feita para quem nunca pisou num tatame." },
  { q: "Estou fora de forma.", a: "O condicionamento vem do treino. Você respeita o seu ritmo e o professor ajusta a intensidade." },
  { q: "Tenho medo de me machucar.", a: "Turmas com número limitado de alunos, tatame padrão olímpico e técnica antes de força." },
  { q: "Não tenho kimono.", a: "Na aula experimental, venha de calça de lycra ou moletom e traga uma garrafa de água. O kimono fica para depois." },
];

export const STRUCTURE = [
  { title: "Tatame padrão olímpico", text: "Piso certo para cair, rolar e treinar com segurança." },
  { title: "Turmas com limite de alunos", text: "Professor perto de você, corrigindo de verdade." },
  { title: "Jiu-Jitsu, No-Gi e Wrestling", text: "Com kimono, sem kimono e quedas para o Jiu-Jitsu." },
  { title: "Ambiente climatizado", text: "Ar-condicionado no verão de Blumenau faz diferença." },
  { title: "Transmissão ao vivo", text: "Sala de espera com imagem do tatame para pais e acompanhantes." },
];

export const FAQ = [
  {
    q: "Onde treinar Jiu-Jitsu em Blumenau?",
    a: `A Black Helmet Team fica no bairro Garcia, em Blumenau (SC), na ${ADDRESS.street}. A academia é comandada pelo Mauricio Melo, faixa preta 6º grau de Carlos Gracie Jr., e tem turmas de adulto do iniciante ao avançado, kids a partir de 5 anos e aula particular.`,
  },
  {
    q: "Preciso estar em forma para começar no Jiu-Jitsu?",
    a: "Não. O condicionamento vem com o treino. A aula experimental é feita para quem nunca treinou, e o professor ajusta a intensidade ao seu ritmo.",
  },
  {
    q: "Como funciona a aula experimental?",
    a: "A primeira aula é gratuita. Você agenda pelo site ou pelo WhatsApp, chega 10 minutos antes, conversa rapidamente com a equipe sobre saúde, condicionamento e objetivo e faz a aula com a turma. Venha de calça de lycra ou moletom e traga uma garrafa de água.",
  },
  {
    q: "Preciso ter kimono na primeira aula?",
    a: "Não. Na aula experimental, venha de calça de lycra ou moletom e traga uma garrafa de água. Se decidir continuar, a equipe orienta sobre o kimono.",
  },
  {
    q: "Qual a idade mínima para o Jiu-Jitsu kids?",
    a: `A partir de 5 anos. São duas turmas por idade, de 5 a 9 anos e de 10 a 14 anos, com ${KIDS_TEAM}, e os pais acompanham pela sala de espera com transmissão ao vivo.`,
  },
  {
    q: "Mulheres podem treinar Jiu-Jitsu sem experiência?",
    a: "Sim. A primeira aula é feita para quem nunca treinou: você começa pelo básico, no seu ritmo, com o professor acompanhando de perto. No Jiu-Jitsu a técnica vence a força, e o tatame é um ambiente de respeito.",
  },
  {
    q: "Tem Jiu-Jitsu para quem tem mais de 40 anos?",
    a: "Sim. Não há turma separada por idade: você treina nas turmas regulares, e o professor ajusta a intensidade ao seu corpo, com foco em mobilidade, força, equilíbrio e bem-estar.",
  },
  {
    q: "Quais são os horários da Black Helmet?",
    a: `${HOURS.map((h) => `${h.label}, ${h.time}`).join("; ")}. A grade de cada turma é enviada pelo WhatsApp quando você agenda.`,
  },
  {
    q: "Quanto custa treinar Jiu-Jitsu na Black Helmet?",
    a: "Os planos são apresentados depois da aula experimental, de acordo com a turma e a frequência que você escolher. Para saber os valores, chame a equipe no WhatsApp.",
  },
  {
    q: "Quem é o Mauricio Melo?",
    a: `Mauricio Melo é faixa preta 6º grau de Carlos Gracie Jr., com ${YEARS_JIU_JITSU} anos de Jiu-Jitsu e ${YEARS_BLACK_BELT} de faixa preta. É ouro no Europeu IBJJF (kimono), bronze no Mundial IBJJF (kimono), ${ADCC_TITLES}x campeão em eventos ADCC e competiu no ADCC Américas em Buenos Aires, em dezembro de 2025. Ensina na Black Helmet, em Blumenau, desde 1998.`,
  },
];

/**
 * Galeria da home (ensaio no tatame, dez/2026). Arquivos em public/img/galeria/: <slug>-640.webp na grade e <slug>.webp
 * (1280px) na tela cheia. A ordem importa: as 8 primeiras aparecem antes de "Ver mais fotos" e fecham linhas
 * inteiras na grade (horizontal ocupa 2 colunas, vertical 1); em cada filtro, as verticais soltas vão para o fim, senão a grade
 * abre buraco no meio. Uma foto de cada cena, sem repetidas. Quem é quem nas fotos (confirmado pelo Leo em 18/12/2026):
 * Mauricio Melo, Professora Maria Helena, Germano (faixa preta, de barba) e Instrutor Andrews (faixa marrom).
 */
export type GalleryCategory = "tatame" | "equipe" | "retratos";
export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: "tatame", label: "No tatame" },
  { id: "equipe", label: "Equipe" },
  { id: "retratos", label: "Retratos" },
];
const H = { width: 1280, height: 850 };
const V = { width: 850, height: 1280 };
export const GALLERY: { slug: string; cat: GalleryCategory; width: number; height: number; alt: string }[] = [
  { slug: "equipe-de-kimono", cat: "equipe", ...H, alt: "Germano, a Professora Maria Helena, Mauricio Melo e o Instrutor Andrews, de kimono, em frente ao letreiro da Black Helmet" },
  { slug: "treino-passagem-de-guarda", cat: "tatame", ...V, alt: "Mauricio Melo passando a guarda da Professora Maria Helena durante um treino" },
  { slug: "mauricio-melo-de-kimono", cat: "retratos", ...V, alt: "Mauricio Melo sorrindo, de kimono e faixa preta, em frente ao letreiro da Black Helmet" },
  { slug: "treino-defesa-de-chute", cat: "tatame", ...V, alt: "Treino de defesa pessoal: a Professora Maria Helena chuta e o Mauricio Melo defende" },
  { slug: "mauricio-melo-retrato", cat: "retratos", ...H, alt: "Retrato do Mauricio Melo de rash guard no tatame da Black Helmet" },
  { slug: "maria-helena-no-tatame", cat: "retratos", ...V, alt: "Professora Maria Helena sentada no tatame, de rash guard da Black Helmet, sorrindo" },
  { slug: "treino-alongamento", cat: "tatame", ...H, alt: "Alongamento em dupla no tatame, com o Instrutor Andrews e a Professora Maria Helena acompanhando de perto" },
  { slug: "equipe-maos-juntas", cat: "equipe", ...H, alt: "Mauricio Melo, a Professora Maria Helena, o Germano e o Instrutor Andrews, de kimono, com as mãos juntas no centro do tatame" },
  { slug: "mauricio-melo-faixa-preta", cat: "retratos", ...V, alt: "Mauricio Melo de kimono, olhando para o lado, com a ponta da faixa preta na mão" },
  { slug: "maria-helena-e-mauricio-melo", cat: "equipe", ...H, alt: "Professora Maria Helena e Mauricio Melo, de kimono e faixa preta, sorrindo" },
  { slug: "mauricio-melo-sem-kimono", cat: "retratos", ...V, alt: "Mauricio Melo de rash guard e bermuda em frente ao letreiro da Black Helmet" },
  { slug: "treino-demonstracao", cat: "tatame", ...H, alt: "A Professora Maria Helena e o Instrutor Andrews acompanham a demonstração de uma técnica com o Germano" },
  { slug: "maria-helena-guarda-alta", cat: "retratos", ...H, alt: "Professora Maria Helena em posição de luta, sorrindo, em frente ao letreiro da Black Helmet" },
  { slug: "germano-e-mauricio-melo", cat: "equipe", ...H, alt: "Germano e Mauricio Melo, de rash guard, em frente ao letreiro da Black Helmet" },
  { slug: "germano-e-mauricio-melo-no-tatame", cat: "equipe", ...V, alt: "Germano e Mauricio Melo, de rash guard, em pé no tatame" },
  { slug: "germano-faixa-preta", cat: "retratos", ...V, alt: "Germano, faixa preta, de kimono no tatame da Black Helmet" },
  { slug: "treino-pegada-na-gola", cat: "tatame", ...H, alt: "Pegada na gola da Professora Maria Helena durante o treino, no tatame" },
  { slug: "maria-helena-rash-guard", cat: "retratos", ...H, alt: "Professora Maria Helena de rash guard da Black Helmet, em frente ao letreiro da academia" },
  { slug: "andrews-faixa-marrom", cat: "retratos", ...V, alt: "Instrutor Andrews, faixa marrom, de kimono no tatame da Black Helmet" },
];

/**
 * Fotos da página. Enquanto estiverem null, a página mostra uma composição com o selo no lugar.
 * Para trocar: coloque o arquivo em public/img/fotos/ (webp, ~1600px no lado maior) e preencha o caminho.
 */
export const PHOTOS: Record<"hero" | "professor" | "kids" | "turma" | "atleta", { src: string | null; alt: string; width?: number; height?: number }> = {
  hero: { src: null, alt: "Aula de Jiu-Jitsu na Black Helmet Team, em Blumenau" },
  professor: { src: "/img/fotos/professor.webp", width: 850, height: 1280, alt: "Mauricio Melo, faixa preta 6º grau, de kimono e braços cruzados" },
  kids: { src: "/img/fotos/kids.webp", width: 1080, height: 1080, alt: "Turma kids de Jiu-Jitsu de kimono no tatame da Black Helmet" },
  turma: { src: null, alt: "Alunos treinando Jiu-Jitsu no tatame da Black Helmet" },
  atleta: { src: "/img/fotos/atleta.webp", width: 1170, height: 793, alt: "Mauricio Melo à beira do tatame no ADCC Américas, em Buenos Aires" },
};
