import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { iconNames } from './lib/icons';

/**
 * Service detail pages. One Markdown file in `src/content/services/` = one page at `/<slug>/`.
 */
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: () =>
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
      /** Line icon shown in a hexagon frame, see src/lib/icons.ts */
      icon: z.enum(iconNames),
      order: z.number().int(),
    }),
});

export const collections = { services };
