import {
  ADDRESS_LINE, AUDIENCES, FAQ, HOURS, INSTAGRAM_URL, KIDS_TEAM, MAPS_URL, PHONE_DISPLAY, SITE_URL, STRUCTURE, TITLES, WHATSAPP_NUMBER, YOUTUBE_URL,
} from "@/content/site";
import { POSTS_BY_DATE, postPath, postsByDate } from "@/content/posts";
import { pagePath } from "@/i18n/pages";

/** llms.txt: resumo factual para buscadores de IA (ChatGPT, Claude, Perplexity, Gemini). Gerado dos mesmos dados da página. */
export const buildLlms = () => `# Black Helmet Team

> A Black Helmet Team é uma academia de Jiu-Jitsu (Brazilian Jiu-Jitsu) no bairro Garcia, em Blumenau, Santa Catarina, fundada em 1998 e comandada pelo Mauricio Melo, faixa preta 6º grau de Carlos Gracie Jr. Tem turmas de adulto do iniciante ao avançado, mulheres, kids a partir de 5 anos, No-Gi, Wrestling para Jiu-Jitsu e aula particular. A entrada é pela aula experimental, agendada pelo WhatsApp.

## Dados da academia

- **Nome:** Black Helmet Team (também "Black Helmet")
- **Modalidade:** Jiu-Jitsu (BJJ), No-Gi, Wrestling para Jiu-Jitsu
- **Endereço:** ${ADDRESS_LINE}
- **Mapa:** ${MAPS_URL}
- **WhatsApp e telefone:** ${PHONE_DISPLAY} (https://wa.me/${WHATSAPP_NUMBER})
- **Horário de funcionamento:** ${HOURS.map((h) => `${h.label}, ${h.time}`).join("; ")}
- **Site:** ${SITE_URL}/
- **Instagram:** ${INSTAGRAM_URL}
- **YouTube:** ${YOUTUBE_URL}

## Turmas

${AUDIENCES.map((a) => `- **${a.tab}:** ${a.lead}`).join("\n")}

## Estrutura

${STRUCTURE.map((s) => `- **${s.title}:** ${s.text}`).join("\n")}

## Professor: Mauricio Melo

${TITLES.map((t) => `- ${t}`).join("\n")}

As turmas kids são conduzidas por ${KIDS_TEAM}.

## Perguntas frequentes

${FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Links

- [Página inicial](${SITE_URL}/): turmas, professor, estrutura, horários e agendamento
- [Agendar aula experimental](${SITE_URL}/#agendar): formulário que abre o WhatsApp com a mensagem pronta
- [WhatsApp](https://wa.me/${WHATSAPP_NUMBER}): canal oficial de atendimento
- [Como chegar](${MAPS_URL}): Google Maps
- [Blog](${SITE_URL}/blog/): técnica, competição e vida de tatame
- [Política de privacidade](${SITE_URL}/privacidade/)

## Blog

${POSTS_BY_DATE.map((p) => `- [${p.title}](${SITE_URL}${postPath(p)}) (${p.category}, ${p.published}): ${p.description}`).join("\n")}

## English version

The whole site is also available in English. Same academy, same facts; classes and team are in Blumenau, Brazil.

- [Home (English)](${SITE_URL}${pagePath("home", "en")})
- [Book a trial class](${SITE_URL}${pagePath("home", "en")}#agendar)
- [Blog (English)](${SITE_URL}${pagePath("blog", "en")})
- [Privacy policy (English)](${SITE_URL}${pagePath("privacy", "en")})
${postsByDate("en").map((p) => `- [${p.title}](${SITE_URL}${p.path})`).join("\n")}
`;
