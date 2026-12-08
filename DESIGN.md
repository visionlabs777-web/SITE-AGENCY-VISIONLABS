---
name: Agency VisionLabs
description: Creative design studio para marcas que querem ir além.
colors:
  ink: "#08080C"
  surface: "#101016"
  surface-raised: "#15151D"
  institutional-purple: "#5A189A"
  signal-purple: "#9D4EDD"
  lilac: "#C77DFF"
  white: "#FFFFFF"
  muted: "#A1A1AA"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(3.9rem, 7.2vw, 8.3rem)"
    fontWeight: 600
    lineHeight: 0.91
    letterSpacing: "-0.075em"
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  none: "0px"
spacing:
  section: "150px 5vw"
  control: "48px"
components:
  button-primary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
---

# Design System: Agency VisionLabs

## Overview

**Creative North Star: "Laboratório visual"**

A Agency VisionLabs apresenta design como matéria em transformação. O preto profundo é o ambiente de trabalho; a luz roxa marca os pontos de intenção; a tipografia monumental dá escala à ideia antes que ela vire peça. A página é uma narrativa contínua, não uma coleção de cards.

A atmosfera é cinematográfica, editorial e precisa. A interface fica em silêncio quando a arte precisa aparecer e usa movimento apenas para orientar exploração e contato. O logo fornecido é preservado como assinatura, sem distorção.

**Key Characteristics:**
- Preto predominante com roxo institucional usado como sinal.
- Tipografia grande, compacta e assimétrica.
- Linhas finas, índices e metadata mono como instrumentos editoriais.
- Portfólio real tratado como prova principal.

## Colors

A paleta cria um palco escuro e neutro para que as artes do portfólio carreguem cor. O lilás é reservado para estados de atenção, não para pintar a interface inteira.

### Primary
- **Roxo de sinal** (#9D4EDD): destaque de palavras, foco, indicadores e energia da marca.
- **Roxo institucional** (#5A189A): luz ambiental e profundidade.

### Neutral
- **Preto profundo** (#08080C): fundo principal e contraste máximo.
- **Superfície de leitura** (#101016): faixas e regiões de transição.
- **Superfície elevada** (#15151D): apoio para imagens e áreas de composição.
- **Branco de saída** (#FFFFFF): textos e ação primária.
- **Cinza de orientação** (#A1A1AA): textos secundários e metadados.

### Named Rules
**The Purple Signal Rule.** Roxo aparece para orientar, destacar ou identificar. Não deve virar ruído neon.

## Typography

**Display Font:** Space Grotesk (sans-serif)
**Body Font:** Inter (sans-serif)
**Label/Mono Font:** IBM Plex Mono

**Character:** Space Grotesk carrega impacto e estranheza controlada; Inter sustenta leitura de briefing e FAQ; IBM Plex Mono indexa o arquivo como se fosse uma bancada de pesquisa.

### Hierarchy
- **Display** (600, clamp 3.9rem–8.3rem, 0.91): hero e CTA final.
- **Headline** (500, clamp 2.7rem–6rem, 0.95): títulos de seção.
- **Title** (500, 1.25rem–2rem): linhas de serviço e projetos.
- **Body** (400, 16px, 1.5–1.7): descrição e conteúdo.
- **Label** (400, 10px, 0.13em, uppercase): índices, sistema e origem.

### Named Rules
**The Line Break Rule.** O display quebra para criar ritmo e não para destacar uma palavra isolada com decoração.

## Layout

A página usa uma narrativa vertical ampla, com container de até 1440px e margens generosas. O hero divide texto e objeto orbital; portfólio usa trilho horizontal no desktop e toque natural no mobile; serviços e processo usam listas editoriais. Em telas menores, a navegação vira menu de tela cheia e as colunas passam a uma sequência linear.

## Elevation & Depth

A profundidade é tonal, com superfícies pretas e roxos suaves em gradientes ambientais. Sombras fortes e cards flutuantes não são parte do sistema. O objeto orbital usa brilho difuso apenas como material e não como decoração repetida.

## Shapes

Controles e superfícies são quadrados, com linhas finas e cantos não arredondados. Imagens podem ocupar recortes proporcionais diferentes, mas não são cortadas quando o detalhe da arte é a prova. Divisores horizontais organizam a leitura.

## Components

### Buttons
- **Shape:** retangular e preciso (0px).
- **Primary:** branco sobre preto, 48px de altura, 22px de padding horizontal.
- **Hover / Focus:** sobe levemente e troca o fundo para lilás; foco usa outline lilás visível.

### Cards / Containers
- **Corner Style:** sem raio.
- **Background:** superfícies tonais e arte real.
- **Shadow Strategy:** sem sombra de repouso; separação por linha, contraste e espaço.
- **Border:** linha de 1px com branco em baixa opacidade.

### Inputs / Fields
- **Style:** campo transparente com sublinhado de 1px.
- **Focus:** o sublinhado muda para lilás sem remover o foco nativo.

### Navigation
- **Style:** logo à esquerda, links no centro e CTA à direita; no mobile, menu sobre fundo preto com links grandes e ordem de leitura preservada.

### Orbital Mark
Uma forma abstrata construída com anéis elípticos, esfera roxa e labels mono. É a assinatura de movimento da abertura, com fallback estático e reduced motion.

## Do's and Don'ts

### Do:
- **Do** manter as artes reais no centro da experiência.
- **Do** usar o logo em seu arquivo original e preservar proporções.
- **Do** manter CTA comercial claro e próximo da narrativa.
- **Do** respeitar foco, teclado, alt text e reduced motion.

### Don't:
- **Don't** inventar clientes, depoimentos, métricas, prazos ou resultados.
- **Don't** transformar a interface em dashboard, game ou catálogo genérico.
- **Don't** usar neon, glassmorphism ou gradiente como linguagem dominante.
- **Don't** substituir as artes autorizadas por imagens genéricas.
