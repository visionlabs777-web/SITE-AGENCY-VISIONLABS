export type PortfolioProject = {
  src: string;
  title: string;
  category: string;
  number: string;
  displayInLogoShowcase?: boolean;
};

const numbers = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => String(from + index).padStart(2, "0"));

const entries = [
  { folder: "camisas", category: "CAMISAS", numbers: numbers(1, 6) },
  { folder: "line-ups", category: "LINE UPs", numbers: numbers(1, 6) },
  { folder: "logotipo", category: "LOGOTIPO", numbers: numbers(1, 5) },
  { folder: "mosaico", category: "MOSAICO", numbers: numbers(1, 2) },
  { folder: "social-media", category: "SOCIAL MEDIA", numbers: numbers(1, 10) },
  { folder: "social-media", category: "ILUSTRAÇÃO", numbers: ["11"] },
  { folder: "social-media", category: "SOCIAL MEDIA", numbers: numbers(12, 22) },
] as const;

const categoryOverrides: Record<string, { category: string; number: string }> = {
  "/assets/portfolio/social-media-04.webp": { category: "LINE UPs", number: "07" },
  "/assets/portfolio/social-media-16.webp": { category: "LINE UPs", number: "08" },
};

export const portfolioProjects: PortfolioProject[] = entries.flatMap(({ folder, category, numbers: projectNumbers }) =>
  projectNumbers.map((number) => {
    const index = Number(number) - 1;
    const suffix = folder === "logotipo" && index === 0 ? "-jpg" : folder === "logotipo" && index === 1 ? "-png" : "";
    const src = `/assets/portfolio/${folder}-${number}${suffix}.webp`;
    const override = categoryOverrides[src];
    return {
      src,
      title: "Arquivo visual",
      category: override?.category ?? category,
      number: override?.number ?? number,
      ...(folder === "logotipo" ? { displayInLogoShowcase: ["01", "03", "05"].includes(number) } : {}),
    };
  }),
);
