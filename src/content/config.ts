import { defineCollection, z } from 'astro:content';

const receitasCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    prepTime: z.string(),
    servings: z.string(),
    image: z.string().optional(), // Caminho da imagem ou URL
    ingredients: z.array(z.string()).optional(), // Opcional, caso queira listar separadamente
    tags: z.array(z.string()).optional(), // Tags para categorização e filtros (Ex: "Doce", "Fácil")
  }),
});

export const collections = {
  'receitas': receitasCollection,
};
