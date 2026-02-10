# Sistema de Design - Receitaria (Baseado no Seara Minha Receita)

Este documento define as diretrizes visuais e de interação para o aplicativo Receitaria. O design deve ser vibrante, amigável e focado na facilidade de uso, seguindo a estética da marca Seara. This file will serve as the single source of truth for design decisions.

## 1. Princípios de Design
- **Vibrante & Amigável:** Uso de cores quentes (laranja/amarelo) e formas arredondadas para transmitir acolhimento e energia.
- **Clareza & Legibilidade:** Tipografia moderna e contraste adequado para fácil leitura de receitas.
- **Interatividade:** Feedback visual claro em todas as ações (hover, clique, notificações).

## 2. Paleta de Cores

### Cores Primárias
- **Primary Orange:** `#F05118` (Ações principais, botões, destaques, ícones)
- **Primary Hover:** `#D34415` (Estado hover de botões primários)
- **Secondary Yellow:** `#FFD200` (Detalhes, badges de destaque, avaliações)

### Cores Neutras & Texto
- **Heading Text:** `#4D4D4D` (Cinza Escuro - Títulos principais)
- **Body Text:** `#666666` (Cinza Médio - Descrições, ingredientes)
- **Background Main:** `#FFFFFF` (Fundo principal, cards)
- **Background Secondary:** `#F8F8F8` (Seções alternadas, fundo da página)
- **Border:** `#E0E0E0` (Divisores sutis)

### Cores de Feedback
- **Success:** `#25D366` (Sucesso, WhatsApp)
- **Error:** `#DC3545` (Erro, exclusão)
- **Warning:** `#FFC107` (Avisos)

## 3. Tipografia

### Fontes
- **Headings (Títulos):** Fonte arredondada e amigável.
    - *Sugestão Web:* `Fredoka`, `Varela Round` ou `Quicksand` (Google Fonts).
    - *Peso:* **Bold (700)** ou **Semi-Bold (600)**.
- **Body (Corpo):** Sans-serif moderna e legível.
    - *Sugestão Web:* `Roboto`, `Open Sans` ou `Inter` (Google Fonts).
    - *Peso:* **Regular (400)** e **Bold (700)** para ênfase.

### Escala Tipográfica (Sugestão Mobile/Web)
- **H1 (Título Página):** 28px - 32px (Bold, Rounded)
- **H2 (Seções):** 24px - 28px (Bold, Rounded)
- **H3 (Subtítulos/Cards):** 20px - 24px (Semi-Bold, Rounded)
- **Body Large:** 18px (Regular)
- **Body Medium:** 16px (Regular) - Padrão de leitura
- **Small/Caption:** 14px (Regular, cores mais claras)
- **Botões:** 16px (Bold, Uppercase opcional)

## 4. Componentes UI

### Botões
- **Estilo Padrão (Primary):**
    - Background: `#F05118`
    - Texto: `#FFFFFF` (Bold)
    - Borda: Nenhuma
    - Border-Radius: `50px` (Cápsula) ou `12px` (Arredondado suave)
    - Padding: `12px 24px`
    - Shadow: Sutil (`0 4px 6px -1px rgba(240, 81, 24, 0.2)`)
    - Hover: Escurecer para `#D34415`, leve scale (1.02).

- **Estilo Secundário (Outline/Ghost):**
    - Background: Transparente
    - Borda: `2px solid #F05118`
    - Texto: `#F05118` (Bold)
    - Hover: Background `#FFF0EB`

### Cards de Receita
- **Container:**
    - Background: `#FFFFFF`
    - Border-Radius: `16px`
    - Shadow: `0 4px 12px rgba(0,0,0,0.08)` (Suave e difusa)
    - Hover: Elevação (`transform: translateY(-4px)`), sombra mais intensa.
- **Imagem:**
    - Border-Radius: `16px 16px 0 0` (Topo arredondado)
    - Aspect Ratio: `4:3` ou `16:9`
- **Conteúdo do Card:**
    - Categoria: Texto pequeno, Uppercase, cor `#F05118` (Bold).
    - Título: Cor `#4D4D4D`, tamanho H3.
    - Meta-info (Tempo/Porções): Ícones cinza claro + texto `#666666`.

### Navegação (Header)
- **Background:** Gradiente Linear (`to right, #F05118, #F98F1D`)
- **Links:** Texto branco (`#FFFFFF`), peso Medium/Bold.
- **Interação:** Opacidade 0.8 no hover ou sublinhado animado.

### Inputs & Formulários
- **Campos:**
    - Background: `#F8F8F8` ou `#FFFFFF`
    - Borda: `1px solid #E0E0E0` (Foco: `#F05118`)
    - Border-Radius: `8px` ou `50px` (para busca)
    - Padding: `12px 16px`

## 5. Elementos Interativos (Feedback)

### Modais / Popups
- **Overlay:** Preto com opacidade (`rgba(0,0,0,0.5)`).
- **Container:** Centralizado, fundo branco, border-radius `16px`.
- **Cabeçalho:** Título em destaque (Laranja ou Cinza Escuro).
- **Ações:** Botões de ação alinhados à direita ou centralizados (Principal vs Cancelar).

### Toasts / Notificações
- **Posição:** Canto superior direito ou inferior central.
- **Estilo:** Card flutuante, border-radius `8px`, sombra média.
- **Tipos:**
    - Sucesso: Ícone verde (`#25D366`) + Texto.
    - Erro: Ícone vermelho (`#DC3545`) + Texto.
    - Info: Ícone azul ou laranja + Texto.
- **Animação:** Slide in/out suave.

## 6. Espaçamento & Layout
Utilizar sistema de grid de 8px (8, 16, 24, 32, 48, 64px) para margens e paddings.
- **Container Principal:** Largura máx 1200px, centralizado.
- **Respiro:** Deixar áreas de respiro (whitespace) generosas entre seções para manter o visual limpo.
