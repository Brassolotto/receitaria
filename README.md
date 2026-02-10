# 🍳 Receitaria

Bem-vindo ao **Receitaria**, um aplicativo moderno e rápido para coleção de receitas, construído com [Astro](https://astro.build).

Este projeto foi desenvolvido com foco em performance, design premium e facilidade de manutenção, utilizando arquivos Markdown para gerenciar o conteúdo das receitas.

## ✨ Funcionalidades

- **Receitas em Markdown**: Adicione e edite receitas facilmente usando arquivos `.md`.
- **Performance Incrível**: Graças à arquitetura "Islands" do Astro, o site é extremamente leve e rápido.
- **Design Premium**: Interface visualmente rica, com sistema de cores harmonioso e tipografia moderna.
- **Busca e Filtros**: (Em desenvolvimento) Encontre suas receitas favoritas rapidamente.
- **Responsivo**: Funciona perfeitamente em dispositivos móveis e desktops.

## 🚀 Como Rodar o Projeto

Siga os passos abaixo para rodar o projeto localmente:

### Pré-requisitos

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/Brassolotto/receitaria.git
cd receitaria
```

2. Instale as dependências:
```bash
npm install
```

### Rodando o Servidor de Desenvolvimento

Inicie o servidor local:

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:4321`.

## 📂 Estrutura do Projeto

A estrutura principal do projeto é organizada da seguinte forma:

```text
/
├── public/             # Arquivos estáticos (imagens, fontes, etc.)
├── src/
│   ├── components/     # Componentes reutilizáveis (Header, Card, etc.)
│   ├── content/
│   │   └── receitas/   # Arquivos Markdown das receitas
│   ├── layouts/        # Layouts das páginas
│   └── pages/          # Páginas da aplicação (Astro routing)
└── package.json
```

## 🛠️ Tecnologias Utilizadas

- **[Astro](https://astro.build)**: Framework web focado em conteúdo.
- **CSS Moderno**: Estilização com variáveis CSS e design system customizado.
- **Markdown**: Para gerenciamento de conteúdo das receitas.

## 📝 Como Adicionar uma Nova Receita

Basta criar um novo arquivo `.md` na pasta `src/content/receitas/` seguindo o padrão de frontmatter estabelecido:

```markdown
---
title: "Nome da Receita"
description: "Uma breve descrição deliciosa."
date: 2024-02-10
image: "/images/nova-receita.jpg"
tags: ["sobremesa", "fácil"]
author: "Seu Nome"
prepTime: "30 min"
cookTime: "40 min"
servings: 4
---

## Ingredientes
- ...

## Modo de Preparo
1. ...
```

---

Desenvolvido com 💙 por Ricardo Brassolotto.
