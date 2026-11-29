import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Timeline milestones — the data that drives the signature scrolling timeline.
// Add a milestone by dropping a new markdown file in src/content/timeline/.
const timeline = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/timeline' }),
  schema: z.object({
    year: z.number(),
    title: z.string(),
    org: z.string(),
    blurb: z.string(),
    // Optional media to showcase prior work (figures, MD visualizations, clips).
    // Files live in public/timeline/ and are referenced by path (no leading slash),
    // e.g. src: "timeline/trajectory.mp4". The base path is applied automatically.
    media: z
      .object({
        type: z.enum(['image', 'video']),
        src: z.string(),
        alt: z.string().optional(), // images: describe the figure for screen readers
        caption: z.string().optional(),
        poster: z.string().optional(), // videos: still frame shown before play
      })
      .optional(),
  }),
});

export const collections = { timeline };
