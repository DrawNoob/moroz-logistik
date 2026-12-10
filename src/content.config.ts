import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Service detail pages. One Markdown file in `src/content/services/` = one page at `/<slug>/`.
 */
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      /** Short name used in navigation, breadcrumbs and structured data. */
      name: z.string(),
      /** First line of the H1. */
      title: z.string(),
      /** Second line of the H1. */
      subtitle: z.string(),
      /** <title> and og:title. */
      seoTitle: z.string(),
      /** Meta description. */
      description: z.string().max(170),
      icon: image(),
      iconAlt: z.string(),
      order: z.number().int(),
    }),
});

export const collections = { services };
