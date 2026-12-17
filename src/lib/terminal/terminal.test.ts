import { describe, expect, it } from 'vitest'
import { PROJECTS } from '@/content/projects'
import { PROFILE } from '@/content/profile'
import { COMMANDS, complete, findCommand, run, suggestionsAfter } from './commands'
import { closest, parse, tokenize } from './parse'
import { STRINGS } from './strings'
import type { Block, Context } from './types'

const ctx = (over: Partial<Context> = {}): Context => ({
  locale: 'fr',
  projects: PROJECTS,
  profile: PROFILE,
  history: [],
  cwd: '~',
  ...over,
})

const text = (blocks: Block[]) => JSON.stringify(blocks)

describe('parse', () => {
  it('keeps quoted strings together', () => {
    expect(tokenize('ask "what is MCP?" now')).toEqual(['ask', 'what is MCP?', 'now'])
  })
  it('separates flags from args', () => {
    const p = parse('Projects --tag agents')
    expect(p.name).toBe('projects')
    expect(p.args).toEqual(['agents'])
    expect([...p.flags]).toEqual(['tag'])
  })
  it('suggests the closest word', () => {
    expect(closest('projets', ['projects', 'project', 'help'])).toBe('projects')
    expect(closest('zzzzzz', ['help'])).toBeUndefined()
  })
})

describe('commands', () => {
  it('every visible command has a description in both languages', () => {
    for (const c of COMMANDS.filter((c) => !c.hidden)) {
      expect(STRINGS.fr.describe[c.name], c.name).toBeTruthy()
      expect(STRINGS.en.describe[c.name], c.name).toBeTruthy()
    }
  })

  it('help lists every visible command', () => {
    const out = text(run('help', ctx()).blocks)
    for (const c of COMMANDS.filter((c) => !c.hidden)) expect(out).toContain(`"command":"${c.name}"`)
    expect(out).not.toContain('"command":"sudo"')
  })

  it('whoami shows the title decided in D1', () => {
    expect(text(run('whoami', ctx()).blocks)).toContain('Forward Deployed AI Engineer')
  })

  it('runs every command without throwing, in fr and en', () => {
    for (const locale of ['fr', 'en'] as const) {
      for (const c of COMMANDS) {
        expect(() => run(c.name, ctx({ locale })), `${locale} ${c.name}`).not.toThrow()
      }
    }
  })

  it('opens every project by slug, alias and cat', () => {
    for (const p of PROJECTS) {
      const title = p.copy.fr.title
      expect(text(run(`project ${p.slug}`, ctx()).blocks)).toContain(title)
      expect(text(run(`open ${p.slug}`, ctx()).blocks)).toContain(title)
      expect(text(run(`cat projects/${p.slug}.md`, ctx()).blocks)).toContain(title)
      expect(text(run(`cat ${p.slug}.md`, ctx({ cwd: '~/projects' })).blocks)).toContain(title)
    }
  })

  it('never shows the internal needs-check status', () => {
    for (const p of PROJECTS.filter((x) => x.status === 'needs-check')) {
      expect(text(run(`project ${p.slug}`, ctx()).blocks)).not.toMatch(/needs-check|à vérifier/)
    }
  })

  it('suggests a project after a typo', () => {
    const out = text(run('project jobnomd', ctx()).blocks)
    expect(out).toContain('project jobnomad')
  })

  it('suggests a command after a typo', () => {
    expect(text(run('projets', ctx()).blocks)).toContain('Vouliez-vous dire')
    expect(text(run('projets', ctx({ locale: 'en' })).blocks)).toContain('Did you mean')
  })

  it('filters projects by tag', () => {
    const out = text(run('projects --tag automation', ctx()).blocks)
    expect(out).toContain('project instagram-comment-to-dm')
    expect(out).not.toContain('project jobnomad')
    expect(run('projects --tag nope', ctx()).blocks[0]).toMatchObject({ tone: 'error' })
  })

  it('shows experience details and refuses unknown ids', () => {
    expect(text(run('experience visa-center', ctx()).blocks)).toContain('44 outils')
    expect(text(run('experience nope', ctx()).blocks)).toContain('Aucune expérience')
  })

  it('returns UI effects', () => {
    expect(run('clear', ctx()).effect).toEqual({ type: 'clear' })
    expect(run('lang en', ctx()).effect).toEqual({ type: 'locale', locale: 'en' })
    expect(run('exit', ctx({ locale: 'en' })).effect).toEqual({ type: 'navigate', href: '/en' })
    expect(run('email', ctx()).effect).toEqual({ type: 'copy', text: PROFILE.email })
    expect(run('cd projects', ctx()).effect).toEqual({ type: 'cwd', path: '~/projects' })
    expect(run('cd ..', ctx({ cwd: '~/projects' })).effect).toEqual({ type: 'cwd', path: '~' })
    expect(run('tuto', ctx()).effect).toEqual({ type: 'tutorial' })
  })

  it('does not invent dates for the undocumented call-centre years', () => {
    expect(text(run('experience customer-service', ctx()).blocks)).toContain("environ 8 ans, jusqu'en 2022")
  })

  it('resolves aliases', () => {
    expect(findCommand('cv')?.name).toBe('pdf')
    expect(findCommand('AIDE')?.name).toBe('help')
  })
})

describe('completion and suggestions', () => {
  it('completes a command name', () => {
    expect(complete('who', ctx()).line).toBe('whoami ')
    expect(complete('pro', ctx()).options).toEqual(['projects', 'project'])
  })
  it('completes a project slug', () => {
    expect(complete('project jobn', ctx()).line).toBe('project jobnomad ')
    expect(complete('project salesmind-', ctx()).options.length).toBe(2)
  })
  it('completes files for cat', () => {
    expect(complete('cat abo', ctx()).line).toBe('cat about.txt ')
  })
  it('offers contextual suggestions that are all valid commands', () => {
    for (const last of [undefined, 'whoami', 'projects', 'project jobnomad', 'experience', 'contact']) {
      for (const s of suggestionsAfter(last, ctx())) expect(findCommand(parse(s).name), s).toBeDefined()
    }
  })
  it('tutorial steps are valid commands', () => {
    for (const locale of ['fr', 'en'] as const) {
      for (const step of STRINGS[locale].tutorial.steps) {
        expect(text(run(step.command, ctx({ locale })).blocks)).not.toContain('"tone":"error"')
      }
    }
  })
})
