// Runtime schema for project content. Types already make missing fields a
// build error; this schema adds the rules TypeScript cannot express
// (formats, non-empty strings, fr/en parity). Checked by the test suite.

import { z } from 'zod'
import { PROJECT_STATUSES, PROJECT_TAGS, PROJECT_TIERS } from './types'

const text = z.string().trim().min(1)

const copySchema = z.object({
  title: text,
  category: text,
  year: z.string().regex(/^\d{4}$/),
  client: text,
  headline: text,
  description: text,
  architecture: text,
  // Exactly 4 for showcase/card projects (checked below); lab entries may have fewer.
  metrics: z.array(z.object({ value: text, label: text })).min(1).max(4),
})

const imageSchema = z.object({
  src: z.string().startsWith('/'),
  alt: text,
  label: text,
  description: z.string().optional(),
  wide: z.boolean().optional(),
})

const codeFileSchema = z.object({
  filename: text,
  language: z.enum(['js', 'json']),
  content: text,
  description: z.string().optional(),
})

const pieceSchema = z.object({
  src: z.string().startsWith('/'),
  alt: text,
  platform: text,
  format: text,
  theme: z.enum(['dark', 'light']).optional(),
  span: z.enum(['normal', 'tall', 'wide']).optional(),
})

const gallerySchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('none') }),
  z.object({
    type: z.literal('workflow'),
    images: z.array(imageSchema).min(1),
    codeFiles: z.array(codeFileSchema).optional(),
    intro: z.string().optional(),
    codeIntro: z.string().optional(),
  }),
  z.object({ type: z.literal('content'), pieces: z.array(pieceSchema).min(1) }),
])

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  tier: z.enum(PROJECT_TIERS),
  tags: z.array(z.enum(PROJECT_TAGS)).min(1),
  status: z.enum(PROJECT_STATUSES),
  accent: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  icon: text,
  stack: z.array(text).min(1),
  gallery: gallerySchema,
  links: z.object({ live: z.url().optional(), repo: z.url().optional() }).optional(),
  copy: z.object({ fr: copySchema, en: copySchema }),
}).superRefine((p, ctx) => {
  // The Work section lays metrics out as a 2×2 grid: cards need exactly 4.
  if (p.tier !== 'lab') {
    for (const locale of ['fr', 'en'] as const) {
      if (p.copy[locale].metrics.length !== 4) {
        ctx.addIssue({ code: 'custom', path: ['copy', locale, 'metrics'], message: 'showcase and card projects need exactly 4 metrics' })
      }
    }
  }
})
