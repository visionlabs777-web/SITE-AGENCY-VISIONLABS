export type CatalogItem = {
  id: string;
  name: string;
  price: string;
  pricePrefix: string;
  priceCents: number;
  description: string;
};

export type CatalogCategory = {
  id: string;
  label: string;
};

export type CatalogGroup = {
  id: string;
  title: string;
  items: CatalogItem[];
};

export const catalogCategories: CatalogCategory[] = [
  {
    "id": "popular",
    "label": "Mais pedidos"
  },
  {
    "id": "todos",
    "label": "Todos"
  },
  {
    "id": "marca",
    "label": "Marca"
  },
  {
    "id": "redes-sociais",
    "label": "Redes Sociais"
  },
  {
    "id": "gestao-redes-sociais",
    "label": "Gestão de Redes Sociais"
  },
  {
    "id": "banners-flyers",
    "label": "Banners e Flyers"
  },
  {
    "id": "impressos",
    "label": "Impressos"
  },
  {
    "id": "papelaria",
    "label": "Papelaria"
  },
  {
    "id": "embalagens",
    "label": "Embalagens"
  },
  {
    "id": "vestuario",
    "label": "Vestuário"
  },
  {
    "id": "catalogos",
    "label": "Catálogos"
  },
  {
    "id": "documentos",
    "label": "Documentos"
  },
  {
    "id": "eventos",
    "label": "Eventos"
  },
  {
    "id": "igrejas",
    "label": "Igrejas"
  },
  {
    "id": "comercios",
    "label": "Comércios"
  },
  {
    "id": "digitais",
    "label": "Materiais Digitais"
  },
  {
    "id": "edicao-imagens",
    "label": "Edição de Imagens"
  },
  {
    "id": "vetorizacao",
    "label": "Vetorização"
  },
  {
    "id": "ilustracao",
    "label": "Ilustração"
  },
  {
    "id": "fachadas",
    "label": "Fachadas"
  },
  {
    "id": "marketplaces",
    "label": "Marketplaces"
  },
  {
    "id": "outros",
    "label": "Outros"
  },
  {
    "id": "sites-gerenciamento",
    "label": "Sites"
  }
];

export const catalogGroups: CatalogGroup[] = [
  {
    "id": "popular",
    "title": "Mais pedidos",
    "items": [
      {
        "id": "Criação de logotipo::R$ 169,90",
        "name": "Criação de logotipo",
        "price": "R$ 169,90",
        "pricePrefix": "A partir de",
        "priceCents": 16990,
        "description": ""
      },
      {
        "id": "Identidade visual básica::R$ 249,90",
        "name": "Identidade visual básica",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Gerenciamento de perfil::R$ 259,90/mês",
        "name": "Gerenciamento de perfil",
        "price": "R$ 259,90/mês",
        "pricePrefix": "A partir de",
        "priceCents": 25990,
        "description": ""
      },
      {
        "id": "Social Media::R$ 79,90 por peça",
        "name": "Social Media",
        "price": "R$ 79,90 por peça",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      }
    ]
  },
  {
    "id": "marca",
    "title": "Logotipo e Identidade Visual",
    "items": [
      {
        "id": "Criação de logotipo::R$ 169,90",
        "name": "Criação de logotipo",
        "price": "R$ 169,90",
        "pricePrefix": "A partir de",
        "priceCents": 16990,
        "description": ""
      },
      {
        "id": "Redesign de logotipo::R$ 129,90",
        "name": "Redesign de logotipo",
        "price": "R$ 129,90",
        "pricePrefix": "A partir de",
        "priceCents": 12990,
        "description": ""
      },
      {
        "id": "Vetorização de logotipo::R$ 59,90",
        "name": "Vetorização de logotipo",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Identidade visual completa::R$ 499,90",
        "name": "Identidade visual completa",
        "price": "R$ 499,90",
        "pricePrefix": "A partir de",
        "priceCents": 49990,
        "description": ""
      },
      {
        "id": "Identidade visual básica::R$ 249,90",
        "name": "Identidade visual básica",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Manual da marca::R$ 299,90",
        "name": "Manual da marca",
        "price": "R$ 299,90",
        "pricePrefix": "A partir de",
        "priceCents": 29990,
        "description": ""
      },
      {
        "id": "Manual de identidade visual::R$ 399,90",
        "name": "Manual de identidade visual",
        "price": "R$ 399,90",
        "pricePrefix": "A partir de",
        "priceCents": 39990,
        "description": ""
      },
      {
        "id": "Paleta de cores::R$ 39,90",
        "name": "Paleta de cores",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Definição de tipografia::R$ 39,90",
        "name": "Definição de tipografia",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Símbolo da marca::R$ 89,90",
        "name": "Símbolo da marca",
        "price": "R$ 89,90",
        "pricePrefix": "A partir de",
        "priceCents": 8990,
        "description": ""
      },
      {
        "id": "Monograma::R$ 89,90",
        "name": "Monograma",
        "price": "R$ 89,90",
        "pricePrefix": "A partir de",
        "priceCents": 8990,
        "description": ""
      },
      {
        "id": "Assinatura visual::R$ 79,90",
        "name": "Assinatura visual",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Pattern da marca::R$ 69,90",
        "name": "Pattern da marca",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Ícones personalizados::R$ 59,90",
        "name": "Ícones personalizados",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Aplicações da marca::R$ 79,90",
        "name": "Aplicações da marca",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Mockups da identidade visual::R$ 59,90",
        "name": "Mockups da identidade visual",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Marca d’água::R$ 29,90",
        "name": "Marca d’água",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Logo para perfil::R$ 49,90",
        "name": "Logo para perfil",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Logo horizontal::R$ 49,90",
        "name": "Logo horizontal",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Logo vertical::R$ 49,90",
        "name": "Logo vertical",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Logo reduzida::R$ 49,90",
        "name": "Logo reduzida",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Logo 3D::R$ 79,90",
        "name": "Logo 3D",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Logo em PNG transparente::R$ 19,90",
        "name": "Logo em PNG transparente",
        "price": "R$ 19,90",
        "pricePrefix": "A partir de",
        "priceCents": 1990,
        "description": ""
      }
    ]
  },
  {
    "id": "redes-sociais",
    "title": "Redes Sociais",
    "items": [
      {
        "id": "Post para Instagram::R$ 49,90",
        "name": "Post para Instagram",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Carrossel para Instagram::R$ 89,90",
        "name": "Carrossel para Instagram",
        "price": "R$ 89,90",
        "pricePrefix": "A partir de",
        "priceCents": 8990,
        "description": ""
      },
      {
        "id": "Story para Instagram::R$ 65,90",
        "name": "Story para Instagram",
        "price": "R$ 65,90",
        "pricePrefix": "A partir de",
        "priceCents": 6590,
        "description": ""
      },
      {
        "id": "Capa para Reels::R$ 29,90",
        "name": "Capa para Reels",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Capa para Destaques::R$ 19,90",
        "name": "Capa para Destaques",
        "price": "R$ 19,90",
        "pricePrefix": "A partir de",
        "priceCents": 1990,
        "description": ""
      },
      {
        "id": "Ícones para Destaques::R$ 19,90",
        "name": "Ícones para Destaques",
        "price": "R$ 19,90",
        "pricePrefix": "A partir de",
        "priceCents": 1990,
        "description": ""
      },
      {
        "id": "Kit de Destaques::R$ 59,90",
        "name": "Kit de Destaques",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Template para Instagram::R$ 49,90",
        "name": "Template para Instagram",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Feed personalizado::R$ 249,90",
        "name": "Feed personalizado",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Identidade visual para Instagram::R$ 199,90",
        "name": "Identidade visual para Instagram",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Arte para Facebook::R$ 49,90",
        "name": "Arte para Facebook",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Capa para Facebook::R$ 59,90",
        "name": "Capa para Facebook",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Arte para LinkedIn::R$ 49,90",
        "name": "Arte para LinkedIn",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Capa para LinkedIn::R$ 59,90",
        "name": "Capa para LinkedIn",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Arte para TikTok::R$ 49,90",
        "name": "Arte para TikTok",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Capa para TikTok::R$ 39,90",
        "name": "Capa para TikTok",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Thumbnail para YouTube::R$ 49,90",
        "name": "Thumbnail para YouTube",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Capa para YouTube::R$ 79,90",
        "name": "Capa para YouTube",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Banner para canal::R$ 79,90",
        "name": "Banner para canal",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Arte para WhatsApp::R$ 39,90",
        "name": "Arte para WhatsApp",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Status para WhatsApp::R$ 29,90",
        "name": "Status para WhatsApp",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Card de divulgação::R$ 39,90",
        "name": "Card de divulgação",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Arte para promoção::R$ 49,90",
        "name": "Arte para promoção",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Arte para sorteio::R$ 49,90",
        "name": "Arte para sorteio",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Arte para lançamento::R$ 59,90",
        "name": "Arte para lançamento",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Arte para comunicado::R$ 39,90",
        "name": "Arte para comunicado",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Arte para depoimento::R$ 39,90",
        "name": "Arte para depoimento",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Arte para frase::R$ 29,90",
        "name": "Arte para frase",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Arte para datas comemorativas::R$ 39,90",
        "name": "Arte para datas comemorativas",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Arte para anúncios::R$ 59,90",
        "name": "Arte para anúncios",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Criativos para tráfego pago::R$ 69,90",
        "name": "Criativos para tráfego pago",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      }
    ]
  },
  {
    "id": "gestao-redes-sociais",
    "title": "Gestão de Redes Sociais",
    "items": [
      {
        "id": "Planejamento de Conteúdo::R$ 100,00",
        "name": "Planejamento de Conteúdo",
        "price": "R$ 100,00",
        "pricePrefix": "",
        "priceCents": 10000,
        "description": "Organização estratégica dos conteúdos do mês de acordo com os objetivos da marca."
      },
      {
        "id": "Calendário Editorial::R$ 80,00",
        "name": "Calendário Editorial",
        "price": "R$ 80,00",
        "pricePrefix": "",
        "priceCents": 8000,
        "description": "Definição de pautas, formatos e datas de publicação."
      },
      {
        "id": "Pilares de Conteúdo::R$ 80,00",
        "name": "Pilares de Conteúdo",
        "price": "R$ 80,00",
        "pricePrefix": "",
        "priceCents": 8000,
        "description": "Definição dos principais temas que serão trabalhados no perfil."
      },
      {
        "id": "Estratégia de Conteúdo::R$ 150,00",
        "name": "Estratégia de Conteúdo",
        "price": "R$ 150,00",
        "pricePrefix": "",
        "priceCents": 15000,
        "description": "Direcionamento estratégico para posicionamento, alcance, relacionamento e conversão."
      },
      {
        "id": "Gestão do Perfil::R$ 150,00/mês",
        "name": "Gestão do Perfil",
        "price": "R$ 150,00/mês",
        "pricePrefix": "",
        "priceCents": 15000,
        "description": "Organização e acompanhamento da rotina do perfil conforme o planejamento."
      },
      {
        "id": "Agendamento e Publicação::R$ 100,00/mês",
        "name": "Agendamento e Publicação",
        "price": "R$ 100,00/mês",
        "pricePrefix": "",
        "priceCents": 10000,
        "description": "Programação e publicação dos conteúdos no perfil."
      },
      {
        "id": "Gestão de Interações::R$ 150,00/mês",
        "name": "Gestão de Interações",
        "price": "R$ 150,00/mês",
        "pricePrefix": "",
        "priceCents": 15000,
        "description": "Acompanhamento de comentários e interações com o público."
      },
      {
        "id": "Monitoramento de Métricas::R$ 100,00/mês",
        "name": "Monitoramento de Métricas",
        "price": "R$ 100,00/mês",
        "pricePrefix": "",
        "priceCents": 10000,
        "description": "Acompanhamento dos principais indicadores de desempenho do perfil."
      },
      {
        "id": "Análise de Resultados::R$ 120,00/mês",
        "name": "Análise de Resultados",
        "price": "R$ 120,00/mês",
        "pricePrefix": "",
        "priceCents": 12000,
        "description": "Avaliação dos resultados e identificação de oportunidades de melhoria."
      },
      {
        "id": "Ajuste de Estratégia::R$ 100,00/mês",
        "name": "Ajuste de Estratégia",
        "price": "R$ 100,00/mês",
        "pricePrefix": "",
        "priceCents": 10000,
        "description": "Adaptação do planejamento de acordo com os resultados e comportamento do público."
      },
      {
        "id": "Campanhas e Datas Sazonais::R$ 100,00/campanha",
        "name": "Campanhas e Datas Sazonais",
        "price": "R$ 100,00/campanha",
        "pricePrefix": "",
        "priceCents": 10000,
        "description": "Planejamento de ações para campanhas, datas comemorativas e oportunidades comerciais."
      },
      {
        "id": "Relatório Mensal::R$ 100,00/mês",
        "name": "Relatório Mensal",
        "price": "R$ 100,00/mês",
        "pricePrefix": "",
        "priceCents": 10000,
        "description": "Apresentação dos principais resultados e direcionamentos para o próximo período."
      },
      {
        "id": "Reunião de Alinhamento::INCLUSA",
        "name": "Reunião de Alinhamento",
        "price": "INCLUSA",
        "pricePrefix": "",
        "priceCents": 0,
        "description": "Alinhamento de demandas, resultados e próximos passos da gestão."
      }
    ]
  },
  {
    "id": "banners-flyers",
    "title": "Banners e Flyers",
    "items": [
      {
        "id": "Banner digital::R$ 59,90",
        "name": "Banner digital",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Banner promocional::R$ 59,90",
        "name": "Banner promocional",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Banner institucional::R$ 79,90",
        "name": "Banner institucional",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Banner para site::R$ 69,90",
        "name": "Banner para site",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Banner para loja virtual::R$ 69,90",
        "name": "Banner para loja virtual",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Banner para marketplace::R$ 69,90",
        "name": "Banner para marketplace",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Flyer digital::R$ 59,90",
        "name": "Flyer digital",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Flyer impresso::R$ 69,90",
        "name": "Flyer impresso",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Flyer para eventos::R$ 79,90",
        "name": "Flyer para eventos",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Flyer promocional::R$ 59,90",
        "name": "Flyer promocional",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Flyer para festas::R$ 69,90",
        "name": "Flyer para festas",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Flyer para shows::R$ 79,90",
        "name": "Flyer para shows",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Flyer para igrejas::R$ 59,90",
        "name": "Flyer para igrejas",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Flyer para congressos::R$ 69,90",
        "name": "Flyer para congressos",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Flyer para inauguração::R$ 59,90",
        "name": "Flyer para inauguração",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Flyer para promoção::R$ 59,90",
        "name": "Flyer para promoção",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Flyer para serviços::R$ 59,90",
        "name": "Flyer para serviços",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Flyer para produtos::R$ 59,90",
        "name": "Flyer para produtos",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      }
    ]
  },
  {
    "id": "impressos",
    "title": "Materiais Impressos",
    "items": [
      {
        "id": "Cartão de visita::R$ 39,90",
        "name": "Cartão de visita",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Cartão de visita digital::R$ 39,90",
        "name": "Cartão de visita digital",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Panfleto::R$ 89,90",
        "name": "Panfleto",
        "price": "R$ 89,90",
        "pricePrefix": "A partir de",
        "priceCents": 8990,
        "description": ""
      },
      {
        "id": "Folder::R$ 89,90",
        "name": "Folder",
        "price": "R$ 89,90",
        "pricePrefix": "A partir de",
        "priceCents": 8990,
        "description": ""
      },
      {
        "id": "Folder dobrável::R$ 119,90",
        "name": "Folder dobrável",
        "price": "R$ 119,90",
        "pricePrefix": "A partir de",
        "priceCents": 11990,
        "description": ""
      },
      {
        "id": "Brochura::R$ 149,90",
        "name": "Brochura",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Folheto::R$ 49,90",
        "name": "Folheto",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Cartaz::R$ 69,90",
        "name": "Cartaz",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Pôster::R$ 79,90",
        "name": "Pôster",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Outdoor::R$ 99,90",
        "name": "Outdoor",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Faixa::R$ 69,90",
        "name": "Faixa",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Lona::R$ 79,90",
        "name": "Lona",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Backdrop::R$ 149,90",
        "name": "Backdrop",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Wind banner::R$ 89,90",
        "name": "Wind banner",
        "price": "R$ 89,90",
        "pricePrefix": "A partir de",
        "priceCents": 8990,
        "description": ""
      },
      {
        "id": "Totem::R$ 99,90",
        "name": "Totem",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Display de balcão::R$ 89,90",
        "name": "Display de balcão",
        "price": "R$ 89,90",
        "pricePrefix": "A partir de",
        "priceCents": 8990,
        "description": ""
      },
      {
        "id": "Placa::R$ 69,90",
        "name": "Placa",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Cavalete promocional::R$ 79,90",
        "name": "Cavalete promocional",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Adesivo::R$ 49,90",
        "name": "Adesivo",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Adesivo de vitrine::R$ 99,90",
        "name": "Adesivo de vitrine",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Adesivo para veículo::R$ 149,90",
        "name": "Adesivo para veículo",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Plotagem::R$ 199,90",
        "name": "Plotagem",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Ímã de geladeira::R$ 39,90",
        "name": "Ímã de geladeira",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      }
    ]
  },
  {
    "id": "papelaria",
    "title": "Papelaria Empresarial",
    "items": [
      {
        "id": "Papel timbrado::R$ 39,90",
        "name": "Papel timbrado",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Envelope personalizado::R$ 49,90",
        "name": "Envelope personalizado",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Pasta personalizada::R$ 69,90",
        "name": "Pasta personalizada",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Bloco de notas::R$ 59,90",
        "name": "Bloco de notas",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Agenda personalizada::R$ 149,90",
        "name": "Agenda personalizada",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Calendário::R$ 99,90",
        "name": "Calendário",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Crachá::R$ 39,90",
        "name": "Crachá",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Credencial::R$ 39,90",
        "name": "Credencial",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Assinatura de e-mail::R$ 49,90",
        "name": "Assinatura de e-mail",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Cabeçalho de documento::R$ 29,90",
        "name": "Cabeçalho de documento",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Proposta comercial::R$ 99,90",
        "name": "Proposta comercial",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Orçamento personalizado::R$ 79,90",
        "name": "Orçamento personalizado",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Recibo personalizado::R$ 59,90",
        "name": "Recibo personalizado",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Ficha de atendimento::R$ 59,90",
        "name": "Ficha de atendimento",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Ordem de serviço::R$ 59,90",
        "name": "Ordem de serviço",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Formulário personalizado::R$ 59,90",
        "name": "Formulário personalizado",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Certificado::R$ 39,90",
        "name": "Certificado",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Diploma::R$ 49,90",
        "name": "Diploma",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Carnê::R$ 99,90",
        "name": "Carnê",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Receituário::R$ 59,90",
        "name": "Receituário",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Comanda personalizada::R$ 49,90",
        "name": "Comanda personalizada",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      }
    ]
  },
  {
    "id": "embalagens",
    "title": "Embalagens e Produtos",
    "items": [
      {
        "id": "Design de embalagem::R$ 199,90",
        "name": "Design de embalagem",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Caixa personalizada::R$ 169,90",
        "name": "Caixa personalizada",
        "price": "R$ 169,90",
        "pricePrefix": "A partir de",
        "priceCents": 16990,
        "description": ""
      },
      {
        "id": "Sacola personalizada::R$ 119,90",
        "name": "Sacola personalizada",
        "price": "R$ 119,90",
        "pricePrefix": "A partir de",
        "priceCents": 11990,
        "description": ""
      },
      {
        "id": "Rótulo::R$ 79,90",
        "name": "Rótulo",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Etiqueta::R$ 49,90",
        "name": "Etiqueta",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Tag de produto::R$ 49,90",
        "name": "Tag de produto",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Etiqueta para roupa::R$ 49,90",
        "name": "Etiqueta para roupa",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Cartela de produto::R$ 69,90",
        "name": "Cartela de produto",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Adesivo para embalagem::R$ 49,90",
        "name": "Adesivo para embalagem",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Lacre personalizado::R$ 39,90",
        "name": "Lacre personalizado",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Cinta para embalagem::R$ 79,90",
        "name": "Cinta para embalagem",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Sleeve::R$ 99,90",
        "name": "Sleeve",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Papel de seda personalizado::R$ 79,90",
        "name": "Papel de seda personalizado",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Embalagem para alimentos::R$ 199,90",
        "name": "Embalagem para alimentos",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Embalagem para cosméticos::R$ 249,90",
        "name": "Embalagem para cosméticos",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Embalagem para suplementos::R$ 249,90",
        "name": "Embalagem para suplementos",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Embalagem para medicamentos::R$ 299,90",
        "name": "Embalagem para medicamentos",
        "price": "R$ 299,90",
        "pricePrefix": "A partir de",
        "priceCents": 29990,
        "description": ""
      },
      {
        "id": "Embalagem para delivery::R$ 149,90",
        "name": "Embalagem para delivery",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Mockup de embalagem::R$ 79,90",
        "name": "Mockup de embalagem",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Mockup de produto::R$ 59,90",
        "name": "Mockup de produto",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      }
    ]
  },
  {
    "id": "vestuario",
    "title": "Vestuário e Estampas",
    "items": [
      {
        "id": "Estampa para camisa::R$ 69,90",
        "name": "Estampa para camisa",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Estampa para camiseta::R$ 69,90",
        "name": "Estampa para camiseta",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Design de uniforme::R$ 129,90",
        "name": "Design de uniforme",
        "price": "R$ 129,90",
        "pricePrefix": "A partir de",
        "priceCents": 12990,
        "description": ""
      },
      {
        "id": "Camisa personalizada::R$ 89,90",
        "name": "Camisa personalizada",
        "price": "R$ 89,90",
        "pricePrefix": "A partir de",
        "priceCents": 8990,
        "description": ""
      },
      {
        "id": "Uniforme empresarial::R$ 149,90",
        "name": "Uniforme empresarial",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Uniforme esportivo::R$ 149,90",
        "name": "Uniforme esportivo",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Uniforme para eventos::R$ 119,90",
        "name": "Uniforme para eventos",
        "price": "R$ 119,90",
        "pricePrefix": "A partir de",
        "priceCents": 11990,
        "description": ""
      },
      {
        "id": "Camisa de time::R$ 149,90",
        "name": "Camisa de time",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Camisa para igreja::R$ 99,90",
        "name": "Camisa para igreja",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Camisa para congresso::R$ 99,90",
        "name": "Camisa para congresso",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Camisa para empresa::R$ 99,90",
        "name": "Camisa para empresa",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Boné personalizado::R$ 69,90",
        "name": "Boné personalizado",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Ecobag personalizada::R$ 69,90",
        "name": "Ecobag personalizada",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Avental personalizado::R$ 69,90",
        "name": "Avental personalizado",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Estampa corrida::R$ 149,90",
        "name": "Estampa corrida",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Pattern para tecido::R$ 99,90",
        "name": "Pattern para tecido",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Mockup de camiseta::R$ 49,90",
        "name": "Mockup de camiseta",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Mockup de uniforme::R$ 59,90",
        "name": "Mockup de uniforme",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      }
    ]
  },
  {
    "id": "catalogos",
    "title": "Catálogos e Cardápios",
    "items": [
      {
        "id": "Catálogo digital::R$ 159,90",
        "name": "Catálogo digital",
        "price": "R$ 159,90",
        "pricePrefix": "A partir de",
        "priceCents": 15990,
        "description": ""
      },
      {
        "id": "Catálogo impresso::R$ 249,90",
        "name": "Catálogo impresso",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Catálogo de produtos::R$ 199,90",
        "name": "Catálogo de produtos",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Catálogo de serviços::R$ 149,90",
        "name": "Catálogo de serviços",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Cardápio digital::R$ 99,90",
        "name": "Cardápio digital",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Cardápio impresso::R$ 119,90",
        "name": "Cardápio impresso",
        "price": "R$ 119,90",
        "pricePrefix": "A partir de",
        "priceCents": 11990,
        "description": ""
      },
      {
        "id": "Cardápio para restaurante::R$ 149,90",
        "name": "Cardápio para restaurante",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Cardápio para delivery::R$ 119,90",
        "name": "Cardápio para delivery",
        "price": "R$ 119,90",
        "pricePrefix": "A partir de",
        "priceCents": 11990,
        "description": ""
      },
      {
        "id": "Cardápio QR Code::R$ 149,90",
        "name": "Cardápio QR Code",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Tabela de preços::R$ 69,90",
        "name": "Tabela de preços",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Lista de serviços::R$ 69,90",
        "name": "Lista de serviços",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Portfólio::R$ 199,90",
        "name": "Portfólio",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Portfólio comercial::R$ 249,90",
        "name": "Portfólio comercial",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      }
    ]
  },
  {
    "id": "documentos",
    "title": "Documentos e Apresentações",
    "items": [
      {
        "id": "Apresentação comercial::R$ 199,90",
        "name": "Apresentação comercial",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Apresentação institucional::R$ 249,90",
        "name": "Apresentação institucional",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Apresentação empresarial::R$ 249,90",
        "name": "Apresentação empresarial",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Apresentação de projeto::R$ 249,90",
        "name": "Apresentação de projeto",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Pitch comercial::R$ 299,90",
        "name": "Pitch comercial",
        "price": "R$ 299,90",
        "pricePrefix": "A partir de",
        "priceCents": 29990,
        "description": ""
      },
      {
        "id": "Proposta visual::R$ 149,90",
        "name": "Proposta visual",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "E-book::R$ 299,90",
        "name": "E-book",
        "price": "R$ 299,90",
        "pricePrefix": "A partir de",
        "priceCents": 29990,
        "description": ""
      },
      {
        "id": "Capa de e-book::R$ 69,90",
        "name": "Capa de e-book",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Apostila::R$ 199,90",
        "name": "Apostila",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Diagramação de apostila::R$ 249,90",
        "name": "Diagramação de apostila",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Diagramação de livro::R$ 499,90",
        "name": "Diagramação de livro",
        "price": "R$ 499,90",
        "pricePrefix": "A partir de",
        "priceCents": 49990,
        "description": ""
      },
      {
        "id": "Diagramação de revista::R$ 399,90",
        "name": "Diagramação de revista",
        "price": "R$ 399,90",
        "pricePrefix": "A partir de",
        "priceCents": 39990,
        "description": ""
      },
      {
        "id": "Diagramação de jornal::R$ 399,90",
        "name": "Diagramação de jornal",
        "price": "R$ 399,90",
        "pricePrefix": "A partir de",
        "priceCents": 39990,
        "description": ""
      },
      {
        "id": "Diagramação de catálogo::R$ 299,90",
        "name": "Diagramação de catálogo",
        "price": "R$ 299,90",
        "pricePrefix": "A partir de",
        "priceCents": 29990,
        "description": ""
      },
      {
        "id": "Infográfico::R$ 99,90",
        "name": "Infográfico",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Organograma::R$ 99,90",
        "name": "Organograma",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Relatório visual::R$ 199,90",
        "name": "Relatório visual",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      }
    ]
  },
  {
    "id": "eventos",
    "title": "Eventos e Festas",
    "items": [
      {
        "id": "Convite digital::R$ 49,90",
        "name": "Convite digital",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Convite impresso::R$ 59,90",
        "name": "Convite impresso",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Convite de casamento::R$ 99,90",
        "name": "Convite de casamento",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Convite de aniversário::R$ 59,90",
        "name": "Convite de aniversário",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Convite infantil::R$ 59,90",
        "name": "Convite infantil",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Convite empresarial::R$ 69,90",
        "name": "Convite empresarial",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Convite para igreja::R$ 49,90",
        "name": "Convite para igreja",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Convite para congresso::R$ 59,90",
        "name": "Convite para congresso",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Save the Date::R$ 49,90",
        "name": "Save the Date",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Cardápio de evento::R$ 79,90",
        "name": "Cardápio de evento",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Painel para festa::R$ 99,90",
        "name": "Painel para festa",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Painel de aniversário::R$ 99,90",
        "name": "Painel de aniversário",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Banner para evento::R$ 69,90",
        "name": "Banner para evento",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Credencial para evento::R$ 39,90",
        "name": "Credencial para evento",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Pulseira personalizada::R$ 39,90",
        "name": "Pulseira personalizada",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Ticket::R$ 39,90",
        "name": "Ticket",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Ingresso::R$ 39,90",
        "name": "Ingresso",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Certificado para evento::R$ 39,90",
        "name": "Certificado para evento",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Placa de homenagem::R$ 69,90",
        "name": "Placa de homenagem",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      }
    ]
  },
  {
    "id": "igrejas",
    "title": "Materiais para Igrejas",
    "items": [
      {
        "id": "Flyer para culto::R$ 59,90",
        "name": "Flyer para culto",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Flyer para congresso::R$ 69,90",
        "name": "Flyer para congresso",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Flyer para conferência::R$ 69,90",
        "name": "Flyer para conferência",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Flyer para campanha::R$ 59,90",
        "name": "Flyer para campanha",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Flyer para vigília::R$ 59,90",
        "name": "Flyer para vigília",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Flyer para círculo de oração::R$ 59,90",
        "name": "Flyer para círculo de oração",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Flyer infantil::R$ 59,90",
        "name": "Flyer infantil",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Flyer para jovens::R$ 59,90",
        "name": "Flyer para jovens",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Flyer para mulheres::R$ 59,90",
        "name": "Flyer para mulheres",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Flyer para homens::R$ 59,90",
        "name": "Flyer para homens",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Banner para igreja::R$ 69,90",
        "name": "Banner para igreja",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Capa para transmissão::R$ 49,90",
        "name": "Capa para transmissão",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Thumbnail para culto::R$ 49,90",
        "name": "Thumbnail para culto",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Arte para versículo::R$ 39,90",
        "name": "Arte para versículo",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Arte para programação semanal::R$ 49,90",
        "name": "Arte para programação semanal",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Certificado::R$ 39,90",
        "name": "Certificado",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Convite::R$ 49,90",
        "name": "Convite",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Camisa para congresso::R$ 99,90",
        "name": "Camisa para congresso",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      }
    ]
  },
  {
    "id": "comercios",
    "title": "Materiais para Comércios",
    "items": [
      {
        "id": "Arte para promoção::R$ 49,90",
        "name": "Arte para promoção",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Arte para oferta::R$ 49,90",
        "name": "Arte para oferta",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Arte para liquidação::R$ 49,90",
        "name": "Arte para liquidação",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Arte para inauguração::R$ 59,90",
        "name": "Arte para inauguração",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Arte para horário de funcionamento::R$ 39,90",
        "name": "Arte para horário de funcionamento",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Arte para aviso::R$ 39,90",
        "name": "Arte para aviso",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Arte para tabela de preços::R$ 69,90",
        "name": "Arte para tabela de preços",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Banner para promoção::R$ 59,90",
        "name": "Banner para promoção",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Faixa promocional::R$ 69,90",
        "name": "Faixa promocional",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Cardápio::R$ 99,90",
        "name": "Cardápio",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Catálogo::R$ 199,90",
        "name": "Catálogo",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Etiqueta de preço::R$ 39,90",
        "name": "Etiqueta de preço",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Placa informativa::R$ 59,90",
        "name": "Placa informativa",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Adesivo de vitrine::R$ 99,90",
        "name": "Adesivo de vitrine",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      }
    ]
  },
  {
    "id": "digitais",
    "title": "Materiais Digitais",
    "items": [
      {
        "id": "QR Code personalizado::R$ 29,90",
        "name": "QR Code personalizado",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "QR Code com logotipo::R$ 39,90",
        "name": "QR Code com logotipo",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Link card::R$ 49,90",
        "name": "Link card",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Cartão digital::R$ 99,90",
        "name": "Cartão digital",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Cartão interativo::R$ 149,90",
        "name": "Cartão interativo",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Assinatura digital::R$ 49,90",
        "name": "Assinatura digital",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Banner para e-mail::R$ 49,90",
        "name": "Banner para e-mail",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Cabeçalho para e-mail::R$ 39,90",
        "name": "Cabeçalho para e-mail",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Imagem para campanha de e-mail::R$ 49,90",
        "name": "Imagem para campanha de e-mail",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "PDF interativo::R$ 199,90",
        "name": "PDF interativo",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Catálogo interativo::R$ 249,90",
        "name": "Catálogo interativo",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Portfólio digital::R$ 199,90",
        "name": "Portfólio digital",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      }
    ]
  },
  {
    "id": "edicao-imagens",
    "title": "Edição e Tratamento de Imagens",
    "items": [
      {
        "id": "Tratamento de imagem::R$ 39,90",
        "name": "Tratamento de imagem",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Correção de cores::R$ 29,90",
        "name": "Correção de cores",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Melhoria de qualidade::R$ 29,90",
        "name": "Melhoria de qualidade",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Remoção de fundo::R$ 19,90",
        "name": "Remoção de fundo",
        "price": "R$ 19,90",
        "pricePrefix": "A partir de",
        "priceCents": 1990,
        "description": ""
      },
      {
        "id": "Recorte de imagem::R$ 19,90",
        "name": "Recorte de imagem",
        "price": "R$ 19,90",
        "pricePrefix": "A partir de",
        "priceCents": 1990,
        "description": ""
      },
      {
        "id": "Troca de fundo::R$ 29,90",
        "name": "Troca de fundo",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Montagem de fotos::R$ 49,90",
        "name": "Montagem de fotos",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Manipulação de imagem::R$ 79,90",
        "name": "Manipulação de imagem",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Fotomontagem::R$ 59,90",
        "name": "Fotomontagem",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Restauração de fotos::R$ 79,90",
        "name": "Restauração de fotos",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Colorização de fotos::R$ 79,90",
        "name": "Colorização de fotos",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Remoção de objetos::R$ 39,90",
        "name": "Remoção de objetos",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Ajuste de iluminação::R$ 29,90",
        "name": "Ajuste de iluminação",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Ajuste de contraste::R$ 29,90",
        "name": "Ajuste de contraste",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Retoque de pele::R$ 49,90",
        "name": "Retoque de pele",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Mockup realista::R$ 59,90",
        "name": "Mockup realista",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      }
    ]
  },
  {
    "id": "vetorizacao",
    "title": "Vetorização e Arquivos",
    "items": [
      {
        "id": "Vetorização de logotipo::R$ 59,90",
        "name": "Vetorização de logotipo",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Vetorização de desenho::R$ 49,90",
        "name": "Vetorização de desenho",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Vetorização de imagem::R$ 59,90",
        "name": "Vetorização de imagem",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Conversão para vetor::R$ 49,90",
        "name": "Conversão para vetor",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Conversão de PNG para vetor::R$ 49,90",
        "name": "Conversão de PNG para vetor",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Conversão de JPG para vetor::R$ 49,90",
        "name": "Conversão de JPG para vetor",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Preparação para impressão::R$ 39,90",
        "name": "Preparação para impressão",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Fechamento de arquivo para gráfica::R$ 49,90",
        "name": "Fechamento de arquivo para gráfica",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Ajuste de sangria::R$ 29,90",
        "name": "Ajuste de sangria",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Ajuste de margens::R$ 29,90",
        "name": "Ajuste de margens",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Conversão para CMYK::R$ 19,90",
        "name": "Conversão para CMYK",
        "price": "R$ 19,90",
        "pricePrefix": "A partir de",
        "priceCents": 1990,
        "description": ""
      },
      {
        "id": "Conversão para RGB::R$ 19,90",
        "name": "Conversão para RGB",
        "price": "R$ 19,90",
        "pricePrefix": "A partir de",
        "priceCents": 1990,
        "description": ""
      },
      {
        "id": "Arquivo em PDF::R$ 19,90",
        "name": "Arquivo em PDF",
        "price": "R$ 19,90",
        "pricePrefix": "A partir de",
        "priceCents": 1990,
        "description": ""
      },
      {
        "id": "Arquivo em SVG::R$ 29,90",
        "name": "Arquivo em SVG",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Arquivo em EPS::R$ 29,90",
        "name": "Arquivo em EPS",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Arquivo em AI::R$ 29,90",
        "name": "Arquivo em AI",
        "price": "R$ 29,90",
        "pricePrefix": "A partir de",
        "priceCents": 2990,
        "description": ""
      },
      {
        "id": "Arquivo em PNG::R$ 19,90",
        "name": "Arquivo em PNG",
        "price": "R$ 19,90",
        "pricePrefix": "A partir de",
        "priceCents": 1990,
        "description": ""
      }
    ]
  },
  {
    "id": "ilustracao",
    "title": "Ilustração e Criação Visual",
    "items": [
      {
        "id": "Ilustração vetorial::R$ 99,90",
        "name": "Ilustração vetorial",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Ilustração personalizada::R$ 149,90",
        "name": "Ilustração personalizada",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Mascote::R$ 249,90",
        "name": "Mascote",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Personagem::R$ 199,90",
        "name": "Personagem",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Avatar::R$ 99,90",
        "name": "Avatar",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Caricatura::R$ 149,90",
        "name": "Caricatura",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Ícones personalizados::R$ 69,90",
        "name": "Ícones personalizados",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Elementos gráficos::R$ 59,90",
        "name": "Elementos gráficos",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Pattern::R$ 69,90",
        "name": "Pattern",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Padronagem::R$ 79,90",
        "name": "Padronagem",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Selos::R$ 49,90",
        "name": "Selos",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Emblemas::R$ 79,90",
        "name": "Emblemas",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Brasões::R$ 149,90",
        "name": "Brasões",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Símbolos::R$ 79,90",
        "name": "Símbolos",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Stickers::R$ 49,90",
        "name": "Stickers",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Figurinhas personalizadas::R$ 59,90",
        "name": "Figurinhas personalizadas",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      }
    ]
  },
  {
    "id": "fachadas",
    "title": "Fachadas e Comunicação Visual",
    "items": [
      {
        "id": "Layout de fachada::R$ 149,90",
        "name": "Layout de fachada",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Fachada comercial::R$ 199,90",
        "name": "Fachada comercial",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Letreiro::R$ 99,90",
        "name": "Letreiro",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Placa::R$ 69,90",
        "name": "Placa",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Totem::R$ 99,90",
        "name": "Totem",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Banner::R$ 59,90",
        "name": "Banner",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Faixa::R$ 69,90",
        "name": "Faixa",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Adesivo para vitrine::R$ 99,90",
        "name": "Adesivo para vitrine",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Plotagem de veículo::R$ 249,90",
        "name": "Plotagem de veículo",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Envelopamento::R$ 299,90",
        "name": "Envelopamento",
        "price": "R$ 299,90",
        "pricePrefix": "A partir de",
        "priceCents": 29990,
        "description": ""
      },
      {
        "id": "Sinalização interna::R$ 149,90",
        "name": "Sinalização interna",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Sinalização externa::R$ 149,90",
        "name": "Sinalização externa",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Placas de identificação::R$ 79,90",
        "name": "Placas de identificação",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Placas direcionais::R$ 79,90",
        "name": "Placas direcionais",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      }
    ]
  },
  {
    "id": "marketplaces",
    "title": "Marketplaces e Lojas",
    "items": [
      {
        "id": "Banner para Mercado Livre::R$ 69,90",
        "name": "Banner para Mercado Livre",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Banner para Shopee::R$ 69,90",
        "name": "Banner para Shopee",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Banner para Amazon::R$ 79,90",
        "name": "Banner para Amazon",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Banner para TikTok Shop::R$ 69,90",
        "name": "Banner para TikTok Shop",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Imagens de produto::R$ 49,90",
        "name": "Imagens de produto",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Capa de produto::R$ 49,90",
        "name": "Capa de produto",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Carrossel de produto::R$ 89,90",
        "name": "Carrossel de produto",
        "price": "R$ 89,90",
        "pricePrefix": "A partir de",
        "priceCents": 8990,
        "description": ""
      },
      {
        "id": "Infográfico de produto::R$ 79,90",
        "name": "Infográfico de produto",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Mockup de produto::R$ 59,90",
        "name": "Mockup de produto",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Catálogo para marketplace::R$ 199,90",
        "name": "Catálogo para marketplace",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Arte para promoção de loja::R$ 49,90",
        "name": "Arte para promoção de loja",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Identidade visual para loja virtual::R$ 299,90",
        "name": "Identidade visual para loja virtual",
        "price": "R$ 299,90",
        "pricePrefix": "A partir de",
        "priceCents": 29990,
        "description": ""
      },
      {
        "id": "Banner para Shopify::R$ 79,90",
        "name": "Banner para Shopify",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Banner para e-commerce::R$ 79,90",
        "name": "Banner para e-commerce",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      }
    ]
  },
  {
    "id": "outros",
    "title": "Outros Serviços",
    "items": [
      {
        "id": "Criação de currículo::R$ 49,90",
        "name": "Criação de currículo",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Currículo profissional::R$ 69,90",
        "name": "Currículo profissional",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Media Kit::R$ 199,90",
        "name": "Media Kit",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Press Kit::R$ 249,90",
        "name": "Press Kit",
        "price": "R$ 249,90",
        "pricePrefix": "A partir de",
        "priceCents": 24990,
        "description": ""
      },
      {
        "id": "Kit de apresentação::R$ 199,90",
        "name": "Kit de apresentação",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      },
      {
        "id": "Certificado personalizado::R$ 39,90",
        "name": "Certificado personalizado",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Diploma::R$ 49,90",
        "name": "Diploma",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Carta personalizada::R$ 39,90",
        "name": "Carta personalizada",
        "price": "R$ 39,90",
        "pricePrefix": "A partir de",
        "priceCents": 3990,
        "description": ""
      },
      {
        "id": "Convite personalizado::R$ 59,90",
        "name": "Convite personalizado",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Arte memorial::R$ 59,90",
        "name": "Arte memorial",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Arte comemorativa::R$ 49,90",
        "name": "Arte comemorativa",
        "price": "R$ 49,90",
        "pricePrefix": "A partir de",
        "priceCents": 4990,
        "description": ""
      },
      {
        "id": "Arte para homenagem::R$ 59,90",
        "name": "Arte para homenagem",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Arte para campanha publicitária::R$ 99,90",
        "name": "Arte para campanha publicitária",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Arte para lançamento de produto::R$ 69,90",
        "name": "Arte para lançamento de produto",
        "price": "R$ 69,90",
        "pricePrefix": "A partir de",
        "priceCents": 6990,
        "description": ""
      },
      {
        "id": "Arte para divulgação de serviço::R$ 59,90",
        "name": "Arte para divulgação de serviço",
        "price": "R$ 59,90",
        "pricePrefix": "A partir de",
        "priceCents": 5990,
        "description": ""
      },
      {
        "id": "Arte sob medida::R$ 79,90",
        "name": "Arte sob medida",
        "price": "R$ 79,90",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      },
      {
        "id": "Projeto gráfico personalizado::R$ 199,90",
        "name": "Projeto gráfico personalizado",
        "price": "R$ 199,90",
        "pricePrefix": "A partir de",
        "priceCents": 19990,
        "description": ""
      }
    ]
  },
  {
    "id": "sites-gerenciamento",
    "title": "Sites e Gerenciamento",
    "items": [
      {
        "id": "Domínio para site / configuração::R$ 99,90",
        "name": "Domínio para site / configuração",
        "price": "R$ 99,90",
        "pricePrefix": "A partir de",
        "priceCents": 9990,
        "description": ""
      },
      {
        "id": "Site para perfil / site institucional simples::R$ 149,90",
        "name": "Site para perfil / site institucional simples",
        "price": "R$ 149,90",
        "pricePrefix": "A partir de",
        "priceCents": 14990,
        "description": ""
      },
      {
        "id": "Site para loja virtual::R$ 259,90",
        "name": "Site para loja virtual",
        "price": "R$ 259,90",
        "pricePrefix": "A partir de",
        "priceCents": 25990,
        "description": ""
      },
      {
        "id": "Gerenciamento de perfil::R$ 259,90",
        "name": "Gerenciamento de perfil",
        "price": "R$ 259,90",
        "pricePrefix": "A partir de",
        "priceCents": 25990,
        "description": ""
      },
      {
        "id": "Gerenciamento de perfil — mensal::R$ 259,90/mês",
        "name": "Gerenciamento de perfil — mensal",
        "price": "R$ 259,90/mês",
        "pricePrefix": "A partir de",
        "priceCents": 25990,
        "description": ""
      },
      {
        "id": "Social Media::R$ 79,90 por peça",
        "name": "Social Media",
        "price": "R$ 79,90 por peça",
        "pricePrefix": "A partir de",
        "priceCents": 7990,
        "description": ""
      }
    ]
  }
];
