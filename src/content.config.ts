import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    categories: z.string(),
    relatedLinks: z
      .array(z.object({ title: z.string(), url: z.url(), author: z.string().optional() }))
      .optional(),
  }),
});

export const collections = { posts };
