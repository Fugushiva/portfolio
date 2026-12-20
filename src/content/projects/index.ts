// Registry of every project, in display order.
// To add a project: create src/content/projects/<slug>.ts with
// defineProject({...}), then import it here. Nothing else to keep in sync.

import type { Locale, Project, ProjectCopy } from './types'
import { hexToRgb } from './types'

import visaCrm from './visa-crm'
import brainAi from './brain-ai'
import brainOffice3d from './brain-office-3d'
import hermes from './hermes'
import veilleSpotify from './veille-spotify'
import jobnomad from './jobnomad'
import instagramCommentToDm from './instagram-comment-to-dm'
import salesmindOutreach from './salesmind-outreach'
import brandIdentityOpal from './brand-identity-opal'
import salesmindContentEngine from './salesmind-content-engine'
import veilleHuggingface from './veille-huggingface'
import instagramSavedTranscriber from './instagram-saved-transcriber'
import financePerso from './finance-perso'
import claudeTooling from './claude-tooling'
import localCallAgent from './local-call-agent'
import automationBusiness from './automation-business'
import vaultMcpServer from './vault-mcp-server'
import linkedinAutoPoster from './linkedin-auto-poster'
import pegasus from './pegasus'

export const PROJECTS: Project[] = [
  // First: projects a visitor can open or look at (live link or screenshots).
  // Visa CRM has neither yet (no fictional demo data): it climbs back once it has screenshots.
  brainAi,
  salesmindOutreach,
  instagramCommentToDm,
  visaCrm,
  brainOffice3d,
  hermes,
  claudeTooling,
  localCallAgent,
  instagramSavedTranscriber,
  financePerso,
  veilleSpotify,
  jobnomad,
  brandIdentityOpal,
  salesmindContentEngine,
  veilleHuggingface,
  // Lab: shown in the /cv terminal only (the Work section skips them).
  automationBusiness,
  vaultMcpServer,
  linkedinAutoPoster,
  pegasus,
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
