// Types for the single source of portfolio content.
//
// One project = one file in src/content/projects/<slug>.ts. The same data
// feeds the Work section today, and the project pages, the /cv terminal,
// the PDF CV and the portfolio agent later (roadmap v2, phase 2).

import type { WorkflowImage } from '@/components/WorkflowGallery'
import type { ContentPiece } from '@/components/ContentGrid'
import type { CodeFile } from '@/components/CodeViewer'

export const LOCALES = ['fr', 'en'] as const
export type Locale = (typeof LOCALES)[number]

/** How prominently a project is shown (see vault note 08-inventaire). */
export const PROJECT_TIERS = ['showcase', 'card', 'lab'] as const
export type ProjectTier = (typeof PROJECT_TIERS)[number]

export const PROJECT_TAGS = [
  'agents',
  'ai',
  'automation',
  'fullstack',
  'infra',
  'data',
  'content',
] as const
export type ProjectTag = (typeof PROJECT_TAGS)[number]

/**
 * Real-world state of the project, kept honest:
 * - live: running in production today
 * - shipped: delivered, mission or project finished
 * - in-progress: being built
 * - paused: stopped on purpose or broken, not running
 * - needs-check: status not verified yet — must be settled before it is displayed
 */
export const PROJECT_STATUSES = ['live', 'shipped', 'in-progress', 'paused', 'needs-check'] as const
export type ProjectStatus = (typeof PROJECT_STATUSES)[number]

/** Localized copy shown on the site. */
export interface ProjectCopy {
  title: string
  category: string
  year: string
  client: string
  headline: string
  description: string
  /** Pills separated by " · ". */
  architecture: string
  metrics: { value: string; label: string }[]
}

export type ProjectGallery =
  | { type: 'none' }
  | {
      type: 'workflow'
      images: WorkflowImage[]
      codeFiles?: CodeFile[]
      /** Intro above the screenshots (English only for now). */
      intro?: string
      /** Intro above the code tab (English only for now). */
      codeIntro?: string
    }
  | { type: 'content'; pieces: ContentPiece[] }

export interface Project {
  /** URL-safe id, also the file name: used by project pages and terminal commands. */
  slug: string
  tier: ProjectTier
  tags: ProjectTag[]
  status: ProjectStatus
  /** Signature colour, `#rrggbb`. */
  accent: string
  icon: string
  stack: string[]
  gallery: ProjectGallery
  links?: { live?: string; repo?: string }
  copy: Record<Locale, ProjectCopy>
}

/** Identity helper: gives each project file full type checking. */
export function defineProject(project: Project): Project {
  return project
}

/** `#1db954` → `29,185,84` (used in rgba() backgrounds). */
export function hexToRgb(hex: string): string {
  const value = hex.replace('#', '')
  const r = parseInt(value.slice(0, 2), 16)
  const g = parseInt(value.slice(2, 4), 16)
  const b = parseInt(value.slice(4, 6), 16)
  return `${r},${g},${b}`
}
