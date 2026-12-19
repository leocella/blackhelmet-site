import { Footer } from "@/components/Footer";
import { LangSwitch, Selo } from "@/components/ui";
import { CNPJ, LEGAL_NAME } from "@/content/site";
import { useContent } from "@/i18n/content";
import { useLocale } from "@/i18n/locale";
import { pagePath } from "@/i18n/pages";
import { useUi } from "@/i18n/ui";

// Mesmo critério do LeadForm: com webhook configurado, o lead é gravado antes do envio pelo WhatsApp.
const LEAD_WEBHOOK = Boolean(import.meta.env.VITE_LEAD_WEBHOOK);

const h2 = "pt-4 font-display text-[26px] text-ring";

const BodyPt = ({ phone }: { phone: string }) => (
  <>
    <p>{LEGAL_NAME} (CNPJ {CNPJ}) respeita a Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
    <h2 className={h2}>O que coletamos</h2>
    {LEAD_WEBHOOK ? (
      <p>Quando você usa o formulário de agendamento, seu nome, WhatsApp, turma e período escolhidos ficam registrados no nosso sistema de atendimento, para a equipe retornar o contato, e também são colocados numa mensagem que abre no seu WhatsApp.</p>
    ) : (
      <p>Quando você usa o formulário de agendamento, seu nome, WhatsApp, turma e período escolhidos são colocados numa mensagem que abre no seu WhatsApp. Nada é enviado sem você tocar em enviar.</p>
    )}
    <p>Se você aceitar os cookies de medição, usamos o Google Tag Manager e ferramentas ligadas a ele para contar visitas e cliques, sem identificar você pelo nome.</p>
    <p>Os vídeos do blog vêm do YouTube. O player (youtube-nocookie.com) só carrega quando você toca em assistir; antes disso, a página mostra apenas a miniatura do vídeo, servida pelo YouTube.</p>
    <h2 className={h2}>Para que usamos</h2>
    <p>Para responder seu pedido de aula, apresentar horários e planos e melhorar o site. Não vendemos nem repassamos seus dados.</p>
    <h2 className={h2}>Seus direitos</h2>
    <p>Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento pelo WhatsApp {phone}. Para retirar o consentimento de cookies, limpe os dados do site no seu navegador.</p>
  </>
);

const BodyEn = ({ phone }: { phone: string }) => (
  <>
    <p>{LEGAL_NAME} (CNPJ {CNPJ}) complies with Brazil's General Data Protection Law (LGPD, Law 13,709/2018).</p>
    <h2 className={h2}>What we collect</h2>
    {LEAD_WEBHOOK ? (
      <p>When you use the booking form, your name, WhatsApp number and the class and time you choose are recorded in our customer service system so the team can get back to you, and are also placed in a message that opens in your WhatsApp.</p>
    ) : (
      <p>When you use the booking form, your name, WhatsApp number and the class and time you choose are placed in a message that opens in your WhatsApp. Nothing is sent until you tap send.</p>
    )}
    <p>If you accept analytics cookies, we use Google Tag Manager and tools connected to it to count visits and clicks, without identifying you by name.</p>
    <p>The blog videos come from YouTube. The player (youtube-nocookie.com) only loads when you tap to watch; before that, the page only shows the video thumbnail, served by YouTube.</p>
    <h2 className={h2}>How we use it</h2>
    <p>To respond to your class request, share schedules and plans, and improve the site. We do not sell or share your data.</p>
    <h2 className={h2}>Your rights</h2>
    <p>You can ask to access, correct or delete your data at any time on WhatsApp at {phone}. To withdraw cookie consent, clear this site's data in your browser.</p>
  </>
);

export const Privacy = () => {
  const { locale } = useLocale();
  const { PHONE_DISPLAY } = useContent();
  const t = useUi().privacy;
  const home = pagePath("home", locale);
  return (
    <>
      <header className="border-b border-graphite">
        <div className="wrap flex h-[72px] items-center justify-between gap-4">
          <a href={home} aria-label={t.backAria}><Selo size={48} eager alt="" /></a>
          <LangSwitch />
        </div>
      </header>
      <main className="wrap max-w-3xl py-16 text-steel">
        <h1 className="font-display text-[44px] font-semibold leading-none text-ring">{t.title}</h1>
        <div className="lead mt-8 space-y-5">
          {locale === "en" ? <BodyEn phone={PHONE_DISPLAY} /> : <BodyPt phone={PHONE_DISPLAY} />}
        </div>
        <a href={home} className="btn-primary mt-12">{t.back}</a>
      </main>
      <Footer />
    </>
  );
};
