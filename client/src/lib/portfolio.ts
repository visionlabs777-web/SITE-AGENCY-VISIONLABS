export type PortfolioCategory =
  | "CAMISAS"
  | "LINE UPs"
  | "LOGOTIPO"
  | "MOSAICO"
  | "SOCIAL MEDIA"
  | "ILUSTRAÇÃO";

export type PortfolioProject = {
  src: string;
  title: string;
  category: PortfolioCategory;
  number: string;
  altPt: string;
  altEn: string;
  client?: string;
  contextPt?: string;
  contextEn?: string;
};

const numbers = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, index) =>
    String(from + index).padStart(2, "0"),
  );

const entries = [
  { folder: "camisas", category: "CAMISAS" as const, numbers: numbers(1, 6) },
  { folder: "line-ups", category: "LINE UPs" as const, numbers: numbers(1, 6) },
  { folder: "logotipo", category: "LOGOTIPO" as const, numbers: numbers(1, 5) },
  { folder: "mosaico", category: "MOSAICO" as const, numbers: numbers(1, 2) },
  { folder: "social-media", category: "SOCIAL MEDIA" as const, numbers: numbers(1, 10) },
  { folder: "social-media", category: "ILUSTRAÇÃO" as const, numbers: ["11"] },
  { folder: "social-media", category: "SOCIAL MEDIA" as const, numbers: numbers(12, 22) },
] as const;

const categoryOverrides: Record<string, PortfolioCategory> = {
  "/assets/portfolio/social-media-04.webp": "LINE UPs",
  "/assets/portfolio/social-media-16.webp": "LINE UPs",
};

const altTemplates: Record<
  PortfolioCategory,
  { pt: (num: string) => string; en: (num: string) => string }
> = {
  CAMISAS: {
    pt: (num) => `Design de camisa personalizada e estampa para sublimação — peça ${num}`,
    en: (num) => `Custom shirt and sublimation print design — piece ${num}`,
  },
  "LINE UPs": {
    pt: (num) => `Arte de line-up para evento e divulgação musical — peça ${num}`,
    en: (num) => `Event lineup and music promotion artwork — piece ${num}`,
  },
  LOGOTIPO: {
    pt: (num) => `Criação de logotipo e identidade visual — peça ${num}`,
    en: (num) => `Logo and visual identity design — piece ${num}`,
  },
  MOSAICO: {
    pt: (num) => `Mosaico visual para feed organizado no Instagram — peça ${num}`,
    en: (num) => `Visual mosaic grid for Instagram feed — piece ${num}`,
  },
  "SOCIAL MEDIA": {
    pt: (num) => `Arte estratégica para redes sociais (social media) — peça ${num}`,
    en: (num) => `Strategic social media post design — piece ${num}`,
  },
  "ILUSTRAÇÃO": {
    pt: (num) => `Ilustração digital personalizada para marca — peça ${num}`,
    en: (num) => `Custom digital brand illustration — piece ${num}`,
  },
};

const rawProjects = entries.flatMap(({ folder, category, numbers: projectNumbers }) =>
  projectNumbers.map((rawNumber) => {
    const index = Number(rawNumber) - 1;
    const suffix =
      folder === "logotipo" && index === 0
        ? "-jpg"
        : folder === "logotipo" && index === 1
          ? "-png"
          : "";
    const src = `/assets/portfolio/${folder}-${rawNumber}${suffix}.webp`;
    const resolvedCategory = categoryOverrides[src] ?? category;
    return {
      src,
      category: resolvedCategory,
    };
  }),
);

// Contexto e entregas de destaque (nomes de clientes reais aguardando preenchimento pelo Altamiro)
const featuredContexts: Record<
  string,
  { contextPt: string; contextEn: string }
> = {
  "/assets/portfolio/logotipo-01-jpg.webp": {
    contextPt: "Criação de logotipo e sistema de aplicação em fundo claro e escuro. Cliente: [PREENCHER: nome do cliente]",
    contextEn: "Logo design and light/dark application system. Client: [PREENCHER: client name]",
  },
  "/assets/portfolio/logotipo-03.webp": {
    contextPt: "Identidade visual e símbolo para posicionamento de marca. Cliente: [PREENCHER: nome do cliente]",
    contextEn: "Visual identity and brand symbol design. Client: [PREENCHER: client name]",
  },
  "/assets/portfolio/logotipo-05.webp": {
    contextPt: "Desenvolvimento de logotipo com entrega em vetor e alta resolução. Cliente: [PREENCHER: nome do cliente]",
    contextEn: "Logo development with vector and high-res deliverables. Client: [PREENCHER: client name]",
  },
  "/assets/portfolio/camisas-01.webp": {
    contextPt: "Estampa exclusiva para camisa personalizada e fechamento para sublimação. Cliente: [PREENCHER: nome do cliente]",
    contextEn: "Custom shirt artwork prepared for sublimation printing. Client: [PREENCHER: client name]",
  },
  "/assets/portfolio/camisas-02.webp": {
    contextPt: "Arte para uniforme/camisa personalizada com foco em leitura à distância. Cliente: [PREENCHER: nome do cliente]",
    contextEn: "Custom shirt/uniform print designed for clear visibility. Client: [PREENCHER: client name]",
  },
  "/assets/portfolio/social-media-01.webp": {
    contextPt: "Peça de social media para divulgação comercial no Instagram e WhatsApp. Cliente: [PREENCHER: nome do cliente]",
    contextEn: "Social media promotional post for Instagram and WhatsApp. Client: [PREENCHER: client name]",
  },
  "/assets/portfolio/social-media-02.webp": {
    contextPt: "Criativo para campanha digital com hierarquia de oferta e chamada. Cliente: [PREENCHER: nome do cliente]",
    contextEn: "Digital campaign creative with clear offer hierarchy. Client: [PREENCHER: client name]",
  },
  "/assets/portfolio/line-ups-01.webp": {
    contextPt: "Arte de line-up e divulgação de evento com foco em compartilhamento. Cliente: [PREENCHER: nome do evento]",
    contextEn: "Event lineup poster designed for social sharing. Client: [PREENCHER: event name]",
  },
};

// Numeração sequencial por categoria (sem buracos)
const categoryCounters = new Map<PortfolioCategory, number>();

export const portfolioProjects: PortfolioProject[] = rawProjects.map((item) => {
  const next = (categoryCounters.get(item.category) ?? 0) + 1;
  categoryCounters.set(item.category, next);
  const number = String(next).padStart(2, "0");
  const template = altTemplates[item.category];
  const featured = featuredContexts[item.src];

  return {
    src: item.src,
    title: `${item.category} ${number}`,
    category: item.category,
    number,
    altPt: template.pt(number),
    altEn: template.en(number),
    ...(featured ? { contextPt: featured.contextPt, contextEn: featured.contextEn } : {}),
  };
});
