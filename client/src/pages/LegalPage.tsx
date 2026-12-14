import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

type LegalPageProps = {
  type: "privacy" | "terms";
};

export default function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === "privacy";

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = isPrivacy
      ? "Política de Privacidade | Agency VisionLabs"
      : "Termos de Uso | Agency VisionLabs";
  }, [isPrivacy]);

  return (
    <main className="site-shell">
      <div className="section-pad" style={{ paddingTop: "130px", maxWidth: "820px" }}>
        <Link href="/" className="text-link" style={{ marginBottom: "32px" }}>
          <ArrowLeft size={16} /> Voltar ao início
        </Link>
        <p className="section-index">Agency VisionLabs / Documentos</p>
        <h1 style={{ font: "600 clamp(2rem, 4vw, 3.2rem)/1.05 var(--display)", margin: "0 0 28px" }}>
          {isPrivacy ? "Política de Privacidade" : "Termos de Uso"}
        </h1>

        {isPrivacy ? (
          <div style={{ display: "grid", gap: "18px", color: "var(--muted)", lineHeight: 1.7 }}>
            <p>
              A <strong>Agency VisionLabs</strong> respeita a sua privacidade. Este site não armazena
              dados pessoais em banco de dados próprio ao enviar o formulário de briefing.
            </p>
            <p>
              As informações preenchidas no formulário (nome, empresa, serviço desejado, descrição,
              prazo e investimento estimado) são formatadas localmente no seu navegador apenas para
              gerar uma mensagem pré-preenchida e abrir a conversa oficial no WhatsApp.
            </p>
            <p>
              O idioma selecionado (PT/EN) pode ser salvo localmente no navegador (`localStorage`)
              para manter sua preferência de navegação.
            </p>
            <p>
              Para dúvidas sobre seus dados ou atendimento, entre em contato pelo WhatsApp oficial
              disponível no site ou pelo Instagram{" "}
              <a
                href="https://www.instagram.com/agency_visionlabs/"
                target="_blank"
                rel="noreferrer"
                style={{ color: "var(--lilac)" }}
              >
                @agency_visionlabs
              </a>
              .
            </p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "18px", color: "var(--muted)", lineHeight: 1.7 }}>
            <p>
              Ao navegar no site da <strong>Agency VisionLabs</strong>, você concorda com estes termos
              de uso.
            </p>
            <p>
              Os valores exibidos na seção de pacotes são valores iniciais de referência. Todo
              orçamento, escopo final, prazo de entrega, condições de pagamento e número de
              alterações são formalizados diretamente pelo WhatsApp antes do início do projeto.
            </p>
            <p>
              As artes exibidas no portfólio pertencem ao acervo autorizado da Agency VisionLabs e
              não podem ser reproduzidas ou redistribuídas sem autorização prévia.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
