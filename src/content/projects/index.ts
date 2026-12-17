// Registry of every project, in display order.
// To add a project: create src/content/projects/<slug>.ts with
// defineProject({...}), then import it here. Nothing else to keep in sync.

import type { Locale, Project, ProjectCopy } from './types'
import { hexToRgb } from './types'

import visaCrm from './visa-crm'
import brainOffice3d from './brain-office-3d'
import hermes from './hermes'
import veilleSpotify from './veille-spotify'
import jobnomad from './jobnomad'
import instagramCommentToDm from './instagram-comment-to-dm'
import salesmindOutreach from './salesmind-outreach'
import brandIdentityOpal from './brand-identity-opal'
import salesmindContentEngine from './salesmind-content-engine'
import veilleHuggingface from './veille-huggingface'

export const PROJECTS: Project[] = [
  visaCrm,
  brainOffice3d,
  hermes,
  veilleSpotify,
  jobnomad,
  instagramCommentToDm,
  salesmindOutreach,
  brandIdentityOpal,
  salesmindContentEngine,
  veilleHuggingface,
]

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}

/** Copy for a locale, falling back to French (the default locale). */
export function getProjectCopy(project: Project, locale: string): ProjectCopy {
  return project.copy[(locale === 'en' ? 'en' : 'fr') as Locale]
}

/** Display number shown on the card: '00', '01', … */
export function projectNumber(index: number): string {
  return String(index).padStart(2, '0')
}

export function projectAccentRgb(project: Project): string {
  return hexToRgb(project.accent)
}

export * from './types'
