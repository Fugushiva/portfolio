// Side panel catalogue: every command a visitor can use to get information,
// grouped, with the projects and experiences listed by name. Pure, so the
// panel content is testable and always in sync with the commands.

import { getProjectCopy } from '@/content/projects'
import { STRINGS } from './strings'
import type { Context } from './types'

export interface PanelItem {
  /** Command run when the item is clicked. */
  command: string
  label: string
  hint?: string
  /** Shown but not clickable (e.g. agents announced for later). */
  disabled?: boolean
}

export interface PanelSection {
  id: 'start' | 'career' | 'projects' | 'contact' | 'agents' | 'nav'
  title: string
  items: PanelItem[]
}

/** "Visa CRM — copilote de vente…" → "Visa CRM" */
function shortTitle(title: string): string {
  return title.split(' — ')[0]
}

export function panelSections(ctx: Context): PanelSection[] {
  const s = STRINGS[ctx.locale]
  const d = s.describe
  const other = ctx.locale === 'fr' ? 'en' : 'fr'
  return [
    {
      id: 'start',
      title: s.panel.sections.start,
      items: [
        { command: 'whoami', label: 'whoami', hint: d.whoami },
        { command: 'about', label: 'about', hint: d.about },
        { command: 'stats', label: 'stats', hint: d.stats },
        { command: 'services', label: 'services', hint: d.services },
        { command: 'tuto', label: 'tuto', hint: d.tuto },
        { command: 'help', label: 'help', hint: d.help },
      ],
    },
    {
      id: 'career',
      title: s.panel.sections.career,
      items: [
        { command: 'timeline', label: 'timeline', hint: d.timeline },
        { command: 'experience', label: 'experience', hint: d.experience },
        ...ctx.profile.experience.map((e) => ({
          command: `experience ${e.id}`,
          label: `› ${e.company}`,
          hint: e.role[ctx.locale],
        })),
        { command: 'education', label: 'education', hint: d.education },
        { command: 'skills', label: 'skills', hint: d.skills },
        { command: 'languages', label: 'languages', hint: d.languages },
      ],
    },
    {
      id: 'projects',
      title: s.panel.sections.projects,
      items: [
        { command: 'projects', label: 'projects', hint: d.projects },
        { command: 'search agents', label: 'search <mot>', hint: d.search },
        { command: 'projects --tag agents', label: 'projects --tag agents', hint: s.panel.agentsTagHint },
        { command: 'random', label: 'random', hint: d.random },
        ...ctx.projects.map((p) => ({
          command: `project ${p.slug}`,
          label: `${p.icon} ${shortTitle(getProjectCopy(p, ctx.locale).title)}`,
          hint: `project ${p.slug}`,
        })),
        { command: 'stack', label: 'stack', hint: d.stack },
        { command: 'tree', label: 'tree', hint: d.tree },
      ],
    },
    {
      id: 'contact',
      title: s.panel.sections.contact,
      items: [
        { command: 'contact', label: 'contact', hint: d.contact },
        { command: 'email', label: 'email', hint: d.email },
        { command: 'hire', label: 'hire', hint: d.hire },
      ],
    },
    {
      id: 'agents',
      title: s.panel.sections.agents,
      items: [
        { command: 'ask', label: 'ask', hint: s.panel.soon, disabled: true },
        { command: 'match', label: 'match', hint: s.panel.soon, disabled: true },
      ],
    },
    {
      id: 'nav',
      title: s.panel.sections.nav,
      items: [
        { command: 'clear', label: 'clear', hint: d.clear },
        { command: 'man project', label: 'man <commande>', hint: d.man },
        { command: 'history', label: 'history', hint: d.history },
        { command: `lang ${other}`, label: `lang ${other}`, hint: d.lang },
        { command: 'exit', label: 'exit', hint: d.exit },
      ],
    },
  ]
}

/**
 * Keep sections that still have items matching the query (command, label or
 * hint). A section whose title matches keeps all its items.
 */
export function filterSections(sections: PanelSection[], query: string): PanelSection[] {
  const q = query.trim().toLowerCase()
  if (!q) return sections
  return sections
    .map((section) =>
      section.title.toLowerCase().includes(q)
        ? section
        : {
            ...section,
            items: section.items.filter((i) => `${i.command} ${i.label} ${i.hint ?? ''}`.toLowerCase().includes(q)),
          },
    )
    .filter((section) => section.items.length > 0)
}

/** Lines of the short start-up sequence. */
export function bootLines(ctx: Context): string[] {
  return STRINGS[ctx.locale].boot(ctx.projects.length, ctx.profile.experience.length)
}
