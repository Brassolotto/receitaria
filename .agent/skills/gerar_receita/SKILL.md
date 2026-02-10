---
name: gerar_receita
description: Gera uma nova receita completa com imagem e arquivo markdown, seguindo os padrões do projeto.
---

# Skill: Gerar Receita

Esta skill automatiza a criação de novas receitas no projeto, garantindo estrutura correta e imagens de qualidade.

## Pré-requisitos
- O usuário deve fornecer o **nome da receita** (ex: "Bolo de Cenoura", "Feijoada").

## Passo a Passo

### 1. Planejamento e Conteúdo
1.  **Analise o nome da receita** solicitado pelo usuário.
2.  **Gere o conteúdo da receita** (ingredientes, modo de preparo, tempo, porções) em Português do Brasil.
3.  **Defina os metadados (Frontmatter):**
    -   `title`: Nome da receita (ex: "Bolo de Cenoura com Chocolate").
    -   `description`: Uma breve descrição apetitosa.
    -   `category`: Categoria adequada (ex: "Bolos", "Salgados", "Sobremesas").
    -   `prepTime`: Tempo estimado (ex: "40 min").
    -   `servings`: Rendimento (ex: "8 fatias").
    -   `ingredients`: Lista de ingredientes (array de strings).
    -   `image`: Caminho da imagem (será definido no próximo passo, padrão `/images/slug-da-receita.jpg`).

### 2. Aquisição de Imagem (CRÍTICO)
Siga RIGOROSAMENTE o workflow de imagens:
`view_file .agent/workflows/obtain_recipe_image.md`

1.  **Busca Visual:** Use `search_web` para encontrar uma imagem real de alta qualidade (Unsplash, Pexels, Google Imagens).
    -   *Critérios:* Boa iluminação, foco no alimento, resolução > 800px.
2.  **Download:** Use `run_command` com `curl` para salvar a imagem em `public/images/[slug-da-receita].jpg`.
3.  **Fallback:** SE e SOMENTE SE não encontrar imagem boa, use `generate_image`.

### 3. Criação do Arquivo
1.  **Formate o conteúdo** em Markdown seguindo o padrão de `src/content/receitas/pao-de-queijo.md`.
2.  **Salve o arquivo** em `src/content/receitas/[slug-da-receita].md`. Use hífens para o slug (ex: `bolo-de-cenoura.md`).

## Exemplo de Estrutura do Arquivo (.md)
```markdown
---
title: "Título da Receita"
description: "Descrição curta."
category: "Categoria"
prepTime: "Tempo"
servings: "Rendimento"
ingredients:
  - "Ingrediente 1"
  - "Ingrediente 2"
image: "/images/slug-da-receita.jpg"
---

## Modo de Preparo

1.  Passo 1...
2.  Passo 2...
```

## Validação
-   Verifique se o arquivo foi criado em `src/content/receitas/`.
-   Verifique se a imagem existe em `public/images/`.
-   Confirme com o usuário que a receita foi gerada com sucesso.
