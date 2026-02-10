# 🍳 Receitaria - Documentação do Projeto

Este documento serve como a fonte da verdade técnica e funcional para o projeto **Receitaria**. Ele deve ser consultado e atualizado sempre que novas implementações forem planejadas ou executadas.

## 📝 Visão Geral
A **Receitaria** é uma plataforma moderna de catálogo de receitas, desenvolvida com foco em performance, SEO e uma experiência de usuário vibrante. O projeto utiliza uma arquitetura baseada em conteúdos (Content Collections) para gerenciar as receitas de forma eficiente e escalável.

---

## 🚀 Tecnologias Utilizadas
- **Framework:** [Astro](https://astro.build/) (v5+) - Focado em performance e entrega de HTML estático.
- **Estilização:** CSS Vanilla (nativo) seguindo um Design System rigoroso.
- **Gerenciamento de Dados:** Markdown (.md) com Frontmatter para metadados de receitas.
- **Tipografia:** Google Fonts (Fredoka para títulos, Inter para corpo).
- **Automação:** Skills de IA para geração de novos conteúdos.

---

## 📂 Estrutura de Pastas e Arquivos

```text
/
├── .agent/                  # Configurações e ferramentas do agente AI
│   ├── design/              # Definições do Design System
│   └── skills/              # Automações (Ex: gerar_receita)
├── public/                  # Ativos estáticos (Imagens das receitas)
│   └── images/              # Repositório de fotos (.jpg, .png)
├── src/
│   ├── components/          # Componentes Astro reutilizáveis
│   │   ├── Header.astro     # Navegação e Logo
│   │   ├── Footer.astro     # Rodapé institucional
│   │   └── RecipeCard.astro # Card de exibição na listagem
│   ├── content/
│   │   └── receitas/        # Arquivos .md de cada receita (Fonte de dados)
│   ├── layouts/             # Modelos de página
│   ├── pages/               # Roteamento automático
│   │   ├── index.astro      # Página inicial (Listagem)
│   │   ├── sobre.astro      # Página institucional (Sobre)
│   │   └── receitas/        # Páginas dinâmicas de detalhes
│   └── styles/
│       └── global.css       # Estilos globais e tokens de design
├── astro.config.mjs         # Configuração do framework
└── package.json             # Dependências e scripts
```

---

## ✨ Funcionalidades Atuais

### 1. Catálogo de Receitas (Home)
- Listagem dinâmica de todas as receitas presentes em `src/content/receitas/`.
- Cards interativos com efeito hover (elevação e sombra).
- Exibição de metadados rápidos (Tempo de preparo e Categoria).

### 2. Páginas de Detalhes
- Geração automática de rotas para cada arquivo Markdown.
- Exibição completa de ingredientes e modo de preparo.
- Layout otimizado para leitura e visualização de imagens.

### 3. Página Institucional (Sobre)
- Conteúdo estático apresentando o projeto e sua missão.
- Link direto para retorno à página inicial (Call to Action).

### 4. Automação de Conteúdo (AI Skill)
- Capacidade de gerar novas receitas completas via comando de IA.
- O processo inclui: pesquisa de ingredientes, geração de imagem (DALL-E) e criação do arquivo `.md` formatado.

### 4. Sistema de Tags e Filtros
- Receitas categorizadas por tags (Ex: "Doce", "Salgado", "Fácil").
- Filtro dinâmico na página inicial que permite visualizar apenas receitas de termina tag.
- Implementação via `data-attributes` e JavaScript puro para performance instantânea.

---

## 🎨 Design System (Resumo)
O design é inspirado na estética vibrante e acolhedora da marca Seara.

- **Cores Principais:**
  - Laranja (`#F05118`): Ações primárias e destaques.
  - Amarelo (`#FFD200`): Detalhes e badges.
  - Texto (`#4D4D4D`): Cinza escuro para melhor contraste.
- **Estilo:**
  - Bordas arredondadas (`16px` para cards, `50px` para botões).
  - Sombras suaves e efeitos de foco claros.
  - Layout "limpo" com uso generoso de espaços em branco (gap de 8px).

---

## 📄 Padrão de Arquivo de Receita (.md)
Toda receita deve seguir rigorosamente este formato de Frontmatter:

```markdown
---
title: "Nome da Receita"
description: "Breve descrição atrativa."
category: "Categoria (Ex: Sobremesas)"
prepTime: "X min"
servings: "X pessoas"
ingredients:
  - "Ingrediente 1"
  - "Ingrediente 2"
tags:
  - "Tag 1"
  - "Tag 2"
image: "/images/nome-da-imagem.jpg"
---

## Modo de Preparo
1. Passo um...
2. Passo dois...
```

---

## 🛠 Comandos de Desenvolvimento
- `npm run dev`: Inicia o servidor local em `localhost:4321`.
- `npm run build`: Gera a versão de produção na pasta `dist/`.
- `npm run astro`: Acesso direto ao CLI do Astro.

---

## 💡 Próximos Passos e Contexto
Este arquivo deve ser fornecido ao agente sempre que:
1. Uma nova funcionalidade (Filtros, Busca, Favoritos) for solicitada.
2. Houver necessidade de refatorar componentes existentes.
3. For necessário garantir consistência visual em novas páginas.
