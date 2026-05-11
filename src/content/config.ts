import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Services Collection - JSON data files
const servicesCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/services' }),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    shortDescription: z.string(),
    heroDescription: z.string(),
    icon: z.string(),
    deliverables: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
      })
    ),
    whoItsFor: z.array(z.string()),
    process: z.array(
      z.object({
        step: z.number(),
        title: z.string(),
        description: z.string(),
      })
    ),
    pricingRange: z.object({
      from: z.number(),
      to: z.number().optional(),
      unit: z.enum(['project', 'month', 'page']),
    }),
    relatedServices: z.array(z.string()),
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
    order: z.number().default(0),
  }),
});

// Projects Collection - JSON data files
const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    client: z.string().optional(),
    description: z.string(),
    shortDescription: z.string(),
    url: z.string().url().optional(),
    image: z.object({
      src: z.string(),
      alt: z.string(),
    }),
    thumbnail: z.string(),
    tags: z.array(z.string()),
    category: z.enum(['web-app', 'website', 'ecommerce', 'landing-page']),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    deliverables: z.array(z.string()).optional(),
    results: z.string().optional(),
  }),
});

// Blog Collection - Markdown files
const blogCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  services: servicesCollection,
  projects: projectsCollection,
  blog: blogCollection,
};
