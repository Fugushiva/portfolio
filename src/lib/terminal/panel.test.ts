import { describe, expect, it } from 'vitest'
import { PROJECTS } from '@/content/projects'
import { PROFILE } from '@/content/profile'
import { findCommand } from './commands'
import { bootLines, filterSections, panelSections } from './panel'
import { parse } from './parse'
import type { Context } from './types'

const ctx = (over: Partial<Context> = {}): Context => ({
  locale: 'fr',
  projects: PROJECTS,
  profile: PROFILE,
  history: [],
  cwd: '~',
  ...over,
})

describe('side panel', () => {
  it('only offers real commands', () => {
    for (const locale of ['fr', 'en'] as const) {
      for (const section of panelSections(ctx({ locale }))) {
        for (const item of section.items) {
          expect(findCommand(parse(item.command).name), item.command).toBeDefined()
          expect(item.label.trim()).not.toBe('')
        }
      }
    }
  })

  it('lists every project and every experience', () => {
    const items = panelSections(ctx()).flatMap((s) => s.items.map((i) => i.command))
    for (const p of PROJECTS) expect(items).toContain(`project ${p.slug}`)
    for (const e of PROFILE.experience) expect(items).toContain(`experience ${e.id}`)
  })

  it('uses the short project title', () => {
    const projects = panelSections(ctx()).find((s) => s.id === 'projects')!
    expect(projects.items.map((i) => i.label)).toContain('🛂 Visa CRM')
  })

  it('offers the other language', () => {
    const nav = (locale: 'fr' | 'en') => panelSections(ctx({ locale })).find((s) => s.id === 'nav')!.items.map((i) => i.command)
    expect(nav('fr')).toContain('lang en')
    expect(nav('en')).toContain('lang fr')
  })

  it('shows agents as disabled for now', () => {
    const agents = panelSections(ctx()).find((s) => s.id === 'agents')!
    expect(agents.items.every((i) => i.disabled)).toBe(true)
  })

  it('filters by command, label or hint and drops empty sections', () => {
    const all = panelSections(ctx())
    expect(filterSections(all, '')).toBe(all)
    const visa = filterSections(all, 'visa')
    expect(visa.flatMap((s) => s.items.map((i) => i.command))).toContain('project visa-crm')
    expect(visa.every((s) => s.items.length > 0)).toBe(true)
    expect(filterSections(all, 'zzzz-nothing')).toEqual([])
    const agents = filterSections(all, 'agents ia')
    expect(agents.find((x) => x.id === 'agents')?.items.length).toBe(2)
  })

  it('boot lines mention the real counts', () => {
    const lines = bootLines(ctx()).join(' ')
    expect(lines).toContain(`${PROJECTS.length} projets`)
    expect(lines).toContain(`${PROFILE.experience.length} expériences`)
  })
})
