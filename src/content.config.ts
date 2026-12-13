import { defineCollection, reference, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

// A side card shown in the column beside a timeline entry (paper figure + links).
// Naming a `publication` pulls its title, venue, year and link from publications.yaml.
const asideCard = z
  .object({
    publication: reference('publications').optional(),
    label: z.string().optional(), // small eyebrow; defaults to "Publication" or "Related"
    title: z.string().optional(), // overrides the publication title; required without one
    description: z.string().optional(),
    image: z.string().optional(), // path under public/, e.g. timeline/fig.png
    alt: z.string().optional(),
    caption: z.string().optional(), // shown when the figure is enlarged
    links: z.array(z.object({ label: z.string(), url: z.string() })).optional(),
  })
  .refine((c) => c.publication || c.title, {
    message: 'A side card needs either `publication` or `title`.',
  });

// Timeline entries, grouped by institution in the component.
// Add an entry by dropping a markdown file in src/content/timeline/.
const timeline = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/timeline' }),
  schema: z.object({
    institution: z.string(), // id matching an entry in src/data/institutions.yaml
    order: z.number().optional(), // within-institution sort (lower first); else by start desc
    // Dates as "YYYY" or "YYYY-MM". `start` drives sorting + the group's span.
    start: z.string().regex(/^\d{4}(-\d{2})?$/),
    end: z.string().regex(/^\d{4}(-\d{2})?$/).optional(),
    ongoing: z.boolean().optional(),
    dateLabel: z.string().optional(), // manual override for the displayed date
    hideDate: z.boolean().optional(), // suppress the per-card date (group header carries the span)
    title: z.string(),
    org: z.string().optional(), // small card sub-label (e.g. "with Haynes International")
    blurb: z.string(),
    concurrent: z.string().optional(),
    media: z
      .object({
        type: z.enum(['image', 'video']),
        src: z.string(),
        alt: z.string().optional(),
        caption: z.string().optional(),
        poster: z.string().optional(),
      })
      .optional(),
    aside: z.array(asideCard).optional(), // cards in the right-hand column
  }),
});

// Institutions: major-group metadata (src/data/institutions.yaml). Each needs a unique `id`.
const institutions = defineCollection({
  loader: file('./src/data/institutions.yaml'),
  schema: z.object({
    name: z.string(),
    location: z.string().optional(),
    role: z.string().optional(),
    summary: z.string().optional(),
    note: z.string().optional(), // e.g. a cross-group concurrency note
  }),
});

// Publications: a single editable YAML bibliography (src/data/publications.yaml).
const publications = defineCollection({
  loader: file('./src/data/publications.yaml'),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string().optional(),
    year: z.number(),
    date: z
      .string()
      .regex(/^\d{4}(-\d{2}(-\d{2})?)?$/)
      .optional(), // optional exact date ("YYYY", "YYYY-MM", or "YYYY-MM-DD") for RSS ordering
    url: z.string().optional(),
  }),
});

export const collections = { timeline, institutions, publications };
