import { defineCollection, z } from 'astro:content';

// Shared sub-schemas
const stat = z.object({ value: z.string(), label: z.string() });
const kv = z.object({ label: z.string(), value: z.string() });

const journeyStep = z.object({
  id: z.string(),          // stable slug for quiz (e.g. "mouth")
  num: z.string(),         // display only: "01", "F1" — never coerce to number
  emoji: z.string(),
  title: z.string(),
  body: z.string(),        // may contain <strong>/<em>; rendered via set:html
  tags: z.array(z.string()).default([]),
  info: z.array(kv).default([]),
});

const systems = defineCollection({
  type: 'data',
  schema: z.object({
    meta: z.object({
      id: z.string(),
      order: z.number(),
      systemClass: z.string(),   // verbatim full token, e.g. "system-digestive"
      navLabel: z.string(),
    }),
    navAnchors: z.array(z.object({ href: z.string(), label: z.string() })),
    hero: z.object({
      eyebrow: z.string(),       // verbatim, e.g. "⬡ System 01 · Digestive"
      titleMain: z.string(),
      titleEm: z.string(),
      titleSuffix: z.string().optional(),
      subtitle: z.string(),
      stats: z.array(stat).default([]),
      // OPTIONAL — some systems (e.g. reproductive) omit a single hero anatomy figure
      anatomy: z.object({
        src: z.string(),
        alt: z.string(),
        credit: z.string().optional(),
        maxWidth: z.string().optional(),
        hotspots: z.array(z.object({
          x: z.string(),
          y: z.string(),
          label: z.string(),
          desc: z.string().optional(),
        })).default([]),
      }).optional(),
    }),
    // GROUPS, not a flat array — absorbs reproductive's parallel male/female paths
    journeys: z.array(z.object({
      track: z.string().optional(),  // e.g. "Female · Egg's Path"; absent = single track
      steps: z.array(journeyStep),
    })),
    organs: z.array(z.object({
      id: z.string(),            // stable slug for quiz (e.g. "liver")
      icon: z.string(),
      name: z.string(),
      latin: z.string().optional(),
      description: z.string(),
      stats: z.array(kv).default([]),
    })),
    facts: z.array(z.object({
      label: z.string(),
      value: z.string(),
      description: z.string(),
      // full union (matches FactCard.Props); no default so FactCard's own 'accent' default governs
      tone: z.enum(['accent', 'accent2', 'gold', 'rose', 'teal', 'amber']).optional(),
      source: z.string().optional(),      // citation label, e.g. "Sender et al. 2016"
      sourceUrl: z.string().optional(),   // link to the cited source
    })),
    tips: z.array(z.object({ emoji: z.string(), title: z.string(), body: z.string() })),
  }),
});

export const collections = { systems };
