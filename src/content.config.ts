import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projets = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projets" }),
  schema: z.object({
    title: z.string(),
    year: z.string(),
    format: z.string(),
    /** Son rôle sur le projet (montage, étalonnage, cadre...) */
    role: z.string(),
    /** Graine picsum en attendant les vrais photogrammes */
    seed: z.string(),
    /** Lien YouTube/Vimeo embed quand disponible */
    videoUrl: z.string().optional(),
    /** Ordre d'affichage sur la home */
    order: z.number(),
  }),
});

export const collections = { projets };
