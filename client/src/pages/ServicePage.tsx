import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Check, ChevronDown, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { portfolioProjects, type PortfolioCategory } from "@/lib/portfolio";

const WHATSAPP = "https://wa.me/5511968502169";

export type ServiceSlug =
  | "identidade-visual"
  | "social-media"
  | "web-design"
  | "camisas-sublimacao";

type ServiceConfig = {
  slug: ServiceSlug;
  metaTitle: string;
  metaDescription: string;
  serviceName: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  intro: string;
  priceLabel: string;
  deadlineLabel: string;
  whatsappMessage: string;
  included: string[];
  portfolioCategories: PortfolioCategory[];
  portfolioEmptyNote?: string;
  faqs: Array<{ question: string; answer: string }>;
};

export const SERVICE_PAGES: Record<ServiceSlug, ServiceConfig> = {
  "identidade-visual": {
    slug: "identidade-visual",
    metaTitle: "Criação de Logo e Identidade Visual | Agency VisionLabs",
    metaDescription:
      "Criação de logotipo profissional e identidade visual completa para marcas que querem se destacar. Pacote Start a partir de R$ 497. Peça seu orçamento no WhatsApp.",
    serviceName: "Identidade Visual e Logotipo",
    eyebrow: "Serviço / Identidade Visual",
    h1: "Criação de logo e",
    h1Accent: "identidade visual completa.",
    intro:
      "Desenvolvemos logotipos exclusivos e sistemas visuais prontos para dar credibilidade à sua empresa no Instagram, WhatsApp, embalagens e impressos.",
    priceLabel: "A partir de R$ 497 (Pacote Start)",
    deadlineLabel: "Prazo típico: [PREENCHER: prazo de entrega de logo e identidade visual]",
    whatsappMessage:
      "Olá! Vi a página de Identidade Visual e Logotipo da Agency VisionLabs e gostaria de solicitar um orçamento.",
    included: [
      "Criação de logotipo exclusivo com conceito estratégico",
      "Definição de paleta de cores e tipografia da marca",
      "Variações de aplicação para fundo claro, escuro e foto de perfil",
      "Arquivos finais editáveis e em alta resolução (SVG, PDF e PNG)",
    ],
    portfolioCategories: ["LOGOTIPO"],
    faqs: [
      {
        question: "Em quais formatos recebo meu logotipo?",
        answer:
          "Você recebe os arquivos vetoriais e em alta resolução (SVG, PDF e PNG com fundo transparente), prontos para redes sociais, sites e gráfica.",
      },
      {
        question: "Quantas alterações estão incluídas?",
        answer:
          "[PREENCHER: número de rodadas de alterações incluídas no pacote de identidade visual].",
      },
      {
        question: "Como funciona o pagamento?",
        answer:
          "[PREENCHER: entrada e formas de pagamento aceitas]. Tudo é alinhado pelo WhatsApp antes do início.",
      },
    ],
  },
  "social-media": {
    slug: "social-media",
    metaTitle: "Design para Social Media e Instagram | Agency VisionLabs",
    metaDescription:
      "Artes estratégicas para Instagram, feed organizado, carrosséis e campanhas que geram cliques no WhatsApp. Peça seu orçamento com a Agency VisionLabs.",
    serviceName: "Design para Social Media",
    eyebrow: "Serviço / Social Media",
    h1: "Design para redes sociais",
    h1Accent: "focado em atenção e vendas.",
    intro:
      "Criamos artes para feed, carrosséis, stories, mosaicos e divulgação de eventos com identidade consistente para transformar seguidores em clientes.",
    priceLabel: "Consulte valores ou Pacote Completo a partir de R$ 1.497",
    deadlineLabel: "Prazo típico: [PREENCHER: prazo para pacotes de artes de social media]",
    whatsappMessage:
      "Olá! Vi a página de Design para Social Media da Agency VisionLabs e gostaria de solicitar um orçamento.",
    included: [
      "Artes personalizadas para feed, carrosséis e stories",
      "Hierarquia visual pensada para leitura rápida no celular",
      "Padronização com as cores e fontes da sua marca",
      "Arquivos entregues em alta resolução prontos para publicar",
    ],
    portfolioCategories: ["SOCIAL MEDIA", "MOSAICO", "LINE UPs"],
    faqs: [
      {
        question: "Posso contratar um pacote mensal ou avulso?",
        answer:
          "Sim. Podemos fechar pacotes avulsos (como as 10 artes do Pacote Completo) ou demandas específicas alinhadas pelo WhatsApp.",
      },
      {
        question: "As artes já vêm no tamanho certo do Instagram?",
        answer:
          "Sim, todas as peças são entregues nos formatos corretos para feed, carrossel e stories.",
      },
      {
        question: "Vocês também criam artes para eventos e line-ups?",
        answer:
          "Sim, fazemos artes promocionais, flyers digitais e line-ups para eventos e campanhas.",
      },
    ],
  },
  "web-design": {
    slug: "web-design",
    metaTitle: "Criação de Sites e Landing Pages | Agency VisionLabs",
    metaDescription:
      "Sites e landing pages rápidas, responsivas no celular e com botão direto para WhatsApp. Pacote Site que Vende a partir de R$ 997.",
    serviceName: "Web Design e Landing Pages",
    eyebrow: "Serviço / Web Design",
    h1: "Sites e landing pages",
    h1Accent: "feitas para converter no WhatsApp.",
    intro:
      "Projetamos páginas modernas, leves no celular e estruturadas para aparecer no Google e transformar visitantes em conversas no WhatsApp.",
    priceLabel: "A partir de R$ 997 (Pacote Site que Vende)",
    deadlineLabel: "Prazo típico: [PREENCHER: prazo de entrega de landing page/site]",
    whatsappMessage:
      "Olá! Vi a página de Web Design e Landing Pages da Agency VisionLabs e gostaria de solicitar um orçamento.",
    included: [
      "Layout exclusivo e responsivo (foco em celular e desktop)",
      "Botão flutuante e CTAs estratégicos direcionando ao WhatsApp",
      "Formulário de briefing integrado com mensagem pronta",
      "SEO técnico inicial (título, descrição, sitemap e carregamento rápido)",
    ],
    portfolioCategories: [],
    portfolioEmptyNote:
      "[PREENCHER: links e capturas de tela de sites/landing pages publicados pela Agency VisionLabs]",
    faqs: [
      {
        question: "O site funciona bem no celular?",
        answer:
          "Sim. Como a maior parte dos acessos vem do Instagram e WhatsApp, todo o layout é pensado primeiro para telas de celular.",
      },
      {
        question: "Domínio e hospedagem estão incluídos?",
        answer:
          "[PREENCHER: informar se domínio/hospedagem são contratados à parte pelo cliente com orientação do estúdio].",
      },
      {
        question: "Qual é o prazo para colocar o site no ar?",
        answer:
          "[PREENCHER: prazo típico para publicação de landing page após envio dos textos e fotos].",
      },
    ],
  },
  "camisas-sublimacao": {
    slug: "camisas-sublimacao",
    metaTitle: "Design de Camisas Personalizadas e Sublimação | Agency VisionLabs",
    metaDescription:
      "Criação de artes e estampas exclusivas para camisas personalizadas, uniformes e sublimação, com fechamento de arquivo para gráfica.",
    serviceName: "Camisas Personalizadas e Sublimação",
    eyebrow: "Serviço / Camisas e Sublimação",
    h1: "Artes para camisas",
    h1Accent: "e sublimação profissional.",
    intro:
      "Desenvolvemos estampas exclusivas para camisas personalizadas, uniformes empresariais, equipes e eventos, entregues no padrão técnico certo para sublimação.",
    priceLabel: "Orçamento sob medida: [PREENCHER: valor inicial para arte de camisa/sublimação]",
    deadlineLabel: "Prazo típico: [PREENCHER: prazo de criação de arte para sublimação]",
    whatsappMessage:
      "Olá! Vi a página de Camisas e Sublimação da Agency VisionLabs e gostaria de solicitar um orçamento.",
    included: [
      "Criação de estampa exclusiva frente, costas e mangas conforme necessidade",
      "Mockup realista para visualização antes de produzir",
      "Fechamento de arquivo técnico em alta resolução para sublimação",
      "Ajuste de cores e proporções para diferentes tamanhos",
    ],
    portfolioCategories: ["CAMISAS"],
    faqs: [
      {
        question: "Vocês fazem apenas a arte ou também a produção física?",
        answer:
          "[PREENCHER: esclarecer se a Agency VisionLabs entrega apenas a arte/fechamento para sublimação ou se também atende produção física na cidade].",
      },
      {
        question: "Em qual formato o arquivo vai para a estamparia?",
        answer:
          "Entregamos o arquivo fechado em alta resolução e padrão adequado para impressão em sublimação (PDF/PNG/vetor conforme a estampa).",
      },
      {
        question: "Posso pedir variações de tamanho ou nomes/números?",
        answer:
          "Sim, alinhamos a grade e personalizações necessárias no orçamento pelo WhatsApp.",
      },
    ],
  },
};

const ALL_SERVICE_LINKS: Array<{ slug: ServiceSlug; label: string }> = [
  { slug: "identidade-visual", label: "Identidade Visual" },
  { slug: "social-media", label: "Social Media" },
  { slug: "web-design", label: "Web Design" },
  { slug: "camisas-sublimacao", label: "Camisas e Sublimação" },
];

function upsertMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export default function ServicePage({ slug }: { slug: ServiceSlug }) {
  const config = SERVICE_PAGES[slug];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const examples = portfolioProjects
    .filter((p) => config.portfolioCategories.includes(p.category))
    .slice(0, 6);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = config.metaTitle;
    upsertMeta('meta[name="description"]', "name", "description", config.metaDescription);
    upsertMeta('meta[property="og:title"]', "property", "og:title", config.metaTitle);
    upsertMeta('meta[property="og:description"]', "property", "og:description", config.metaDescription);
    upsertMeta(
      'meta[property="og:url"]',
      "property",
      "og:url",
      `https://agencyvisionlabs.com/${config.slug}`,
    );

    const canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonical) {
      canonical.href = `https://agencyvisionlabs.com/${config.slug}`;
    }

    const scriptId = "service-json-ld";
    let ld = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!ld) {
      ld = document.createElement("script");
      ld.id = scriptId;
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      name: config.serviceName,
      description: config.metaDescription,
      url: `https://agencyvisionlabs.com/${config.slug}`,
      provider: {
        "@type": "ProfessionalService",
        name: "Agency VisionLabs",
        url: "https://agencyvisionlabs.com/",
      },
    });

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [config]);

  const whatsappHref = `${WHATSAPP}?text=${encodeURIComponent(config.whatsappMessage)}`;

  return (
    <main className="site-shell">
      <header className="site-header">
        <Link className="brand-lockup" href="/" aria-label="Agency VisionLabs — início">
          <img src="/assets/logo.svg" alt="Agency VisionLabs" />
        </Link>
        <nav className="desktop-nav" aria-label="Serviços">
          <Link href="/">Início</Link>
          {ALL_SERVICE_LINKS.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}`}
              style={item.slug === slug ? { color: "var(--lilac)" } : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-cta" href={whatsappHref} target="_blank" rel="noreferrer">
            Orçamento <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <section className="section-pad" style={{ paddingTop: "140px", borderBottom: "1px solid var(--line)" }}>
        <Link href="/" className="text-link" style={{ marginBottom: "28px" }}>
          <ArrowLeft size={16} /> Voltar para a página inicial
        </Link>
        <p className="eyebrow">
          <span className="eyebrow-dot" /> {config.eyebrow} — Agency VisionLabs
        </p>
        <h1 className="service-page-h1">
          {config.h1} <em>{config.h1Accent}</em>
        </h1>
        <p className="hero-description" style={{ maxWidth: "660px", marginTop: "24px" }}>
          {config.intro}
        </p>

        <div className="service-page-meta">
          <div>
            <span>Investimento</span>
            <strong>{config.priceLabel}</strong>
          </div>
          <div>
            <span>Prazo</span>
            <strong>{config.deadlineLabel}</strong>
          </div>
        </div>

        <div className="hero-actions" style={{ marginTop: "28px" }}>
          <a className="button button-primary" href={whatsappHref} target="_blank" rel="noreferrer">
            Pedir orçamento no WhatsApp <ArrowUpRight size={17} />
          </a>
          <Link className="text-link" href="/#pacotes">
            Ver todos os pacotes
          </Link>
        </div>
      </section>

      <section className="section-pad" style={{ borderBottom: "1px solid var(--line)" }}>
        <p className="section-index">01 / O que está incluído</p>
        <h2 style={{ font: "500 clamp(2rem,4vw,3.4rem)/1 var(--display)", margin: "0 0 32px" }}>
          Entregas deste serviço
        </h2>
        <ul className="package-features" style={{ maxWidth: "720px", gap: "16px", fontSize: "15px" }}>
          {config.included.map((item) => (
            <li key={item}>
              <Check size={17} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-pad" style={{ borderBottom: "1px solid var(--line)" }}>
        <p className="section-index">02 / Exemplos do acervo</p>
        <h2 style={{ font: "500 clamp(2rem,4vw,3.4rem)/1 var(--display)", margin: "0 0 32px" }}>
          Trabalhos relacionados
        </h2>
        {examples.length > 0 ? (
          <div className="archive-grid">
            {examples.map((project) => (
              <div className="archive-tile" key={project.src}>
                <img src={project.src} alt={project.altPt} loading="lazy" />
                <span>
                  <strong>
                    {project.number} / {project.category}
                  </strong>
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: "13px" }}>
            {config.portfolioEmptyNote}
          </p>
        )}
      </section>

      <section className="section-pad" style={{ borderBottom: "1px solid var(--line)" }}>
        <p className="section-index">03 / Dúvidas frequentes</p>
        <h2 style={{ font: "500 clamp(2rem,4vw,3.4rem)/1 var(--display)", margin: "0 0 32px" }}>
          Perguntas sobre {config.serviceName}
        </h2>
        <div style={{ maxWidth: "760px" }}>
          {config.faqs.map((faq, index) => (
            <div className={`faq-item ${openFaq === index ? "faq-open" : ""}`} key={faq.question}>
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                aria-expanded={openFaq === index}
              >
                {faq.question}
                <ChevronDown size={18} />
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <p className="section-index">04 / Outros serviços</p>
        <div className="service-internal-links">
          {ALL_SERVICE_LINKS.filter((item) => item.slug !== slug).map((item) => (
            <Link key={item.slug} href={`/${item.slug}`} className="text-link">
              {item.label} <ArrowUpRight size={15} />
            </Link>
          ))}
        </div>
      </section>

      <a
        className="floating-whatsapp"
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={`Pedir orçamento de ${config.serviceName} no WhatsApp`}
      >
        <MessageCircle size={20} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </main>
  );
}
