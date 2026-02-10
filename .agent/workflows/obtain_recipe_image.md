---
description: Processo para obter imagens de receitas, priorizando busca na internet antes da geração por IA.
---

Este workflow define a regra de ouro para aquisição de imagens de receitas: **Busca Primeiro, Geração Depois.**

## 1. Identificar a Necessidade
Determine o nome exato da receita e os elementos visuais desejados (ex: "Bolo de Cenoura com cobertura de chocolate", "Pão de Queijo dourado").

## 2. Buscar Imagem Existente (Prioridade Alta)
Antes de gerar qualquer imagem, realize uma busca na internet por imagens de alta qualidade.
- **Fontes sugeridas:** Sites de bancos de imagens gratuitos (Unsplash, Pexels, Pixabay) ou busca geral de imagens (Google Images - filtrar por licença se necessário).
- **Critérios de Qualidade:**
    - Alta resolução (mínimo 800x600).
    - Boa iluminação e composição apetitosa.
    - Sem marcas d'água intrusivas.
- **Ação:**
    1. Use a tool `search_web` para encontrar URLs de imagens candidatas.
    2. Use `run_command` com `curl` ou `wget` para baixar a imagem escolhida para a pasta `public/images/`.
    3. Nomeie o arquivo de forma descritiva e amigável para SEO (ex: `bolo-de-cenoura-chocolate.jpg`).

## 3. Validar a Imagem Baixada
Verifique se o arquivo foi baixado corretamente e é uma imagem válida.
- Se o download falhar ou a imagem for de baixa qualidade, descarte-a e tente outra fonte.

## 4. Gerar Imagem com IA (Fallback)
APENAS se nenhuma imagem adequada for encontrada na etapa 2:
- Utilize a tool `generate_image`.
- Crie um prompt detalhado descrevendo a receita, iluminação (ex: "natural light", "studio lighting") e estilo ("appetizing", "food photography", "4k").
- Salve a imagem gerada na mesma pasta `public/images/`.

## 5. Atualizar o Projeto
- Adicione a referência da imagem (caminho relativo, ex: `/images/nome-arquivo.jpg`) ao arquivo da receita correspondente (frontmatter ou componente).
