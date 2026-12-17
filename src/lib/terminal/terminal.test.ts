import { describe, expect, it } from 'vitest'
import { PROJECTS } from '@/content/projects'
import { PROFILE } from '@/content/profile'
import { COMMANDS, complete, findCommand, run, suggestionsAfter } from './commands'
import { closest, parse, tokenize } from './parse'
import { STRINGS } from './strings'
import { TEASER_COMMANDS } from './teaser'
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

  it('whoami shows the descriptive title, and Forward Deployed only as the role sought', () => {
    const out = text(run('whoami', ctx()).blocks)
    expect(out).toContain('Développeur IA appliquée')
    expect(out).toContain('Je cherche un poste de Forward Deployed')
    expect(text(run('whoami', ctx({ locale: 'en' })).blocks)).toContain('Applied AI Developer')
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

  it('keeps call-centre and TOEFL jobs off the portfolio (decision of 2026-12-17)', () => {
    const ids = PROFILE.experience.map((e) => e.id)
    for (const id of ['n-allo', 'call-centres', 'toefl']) expect(ids).not.toContain(id)
    const all = JSON.stringify(PROFILE).toLowerCase()
    for (const word of ['centre d’appel', "centre d'appel", 'call centre', 'call-centre', 'toefl', 'n-allo', 'be connected']) {
      expect(all, word).not.toContain(word)
    }
  })

  it('describes the latest facts given by Jérôme', () => {
    expect(text(run('experience coveeco', ctx()).blocks)).toContain('plongée')
    expect(text(run('experience sportfinder', ctx()).blocks)).toContain('Bootstrap')
    expect(text(run('experience sportfinder', ctx()).blocks)).toContain('Google Tag Manager')
    expect(text(run('experience sportfinder', ctx()).blocks)).toContain('404')
    const edu = text(run('education', ctx()).blocks)
    expect(edu).toContain('Laravel')
    expect(edu).toContain('Tailwind')
    expect(edu).toContain('Sportfinder')
    expect(edu).not.toMatch(/ECTS|périodes|periods/)
    expect(edu).not.toContain('React')
    expect(text(run('experience epfc', ctx()).blocks)).toContain('rattrapage')
    expect(text(run('project hermes', ctx()).blocks)).toContain('27')
    expect(text(run('project jobnomad', ctx()).blocks)).not.toContain('jobnomad.app')
  })

  it('shows context and related projects in an experience', () => {
    const out = text(run('experience salesmind', ctx()).blocks)
    expect(out).toContain('Refonte LLM')
    expect(out).toContain('project salesmind-outreach')
  })

  it('every experience has at least 2 highlights in both languages', () => {
    for (const e of PROFILE.experience) {
      expect(e.highlights.fr.length, e.id).toBeGreaterThanOrEqual(2)
      expect(e.highlights.en.length, e.id).toBe(e.highlights.fr.length)
    }
  })

  it('stats and services point to real commands', () => {
    for (const k of PROFILE.keyNumbers) expect(text(run(k.command, ctx()).blocks), k.command).not.toContain('"tone":"error"')
    for (const sv of PROFILE.services) expect(text(run(sv.command, ctx()).blocks), sv.command).not.toContain('"tone":"error"')
    expect(text(run('stats', ctx()).blocks)).toContain('1 % → 7 %')
    expect(text(run('services', ctx()).blocks)).toContain('Agents IA en production')
  })

  it('timeline lists every experience', () => {
    const out = text(run('timeline', ctx()).blocks)
    for (const e of PROFILE.experience) expect(out).toContain(`experience ${e.id}`)
  })

  it('searches projects, experiences and skills, accents ignored', () => {
    const out = text(run('search agents', ctx()).blocks)
    expect(out).toContain('project visa-crm')
    expect(out).toContain('project brain-office-3d')
    expect(text(run('search equipe', ctx()).blocks)).toContain('experience')
    expect(text(run('search n8n', ctx()).blocks)).toContain('skills --automation')
    expect(text(run('search zzzqqq', ctx()).blocks)).toContain('Rien trouvé')
    expect(text(run('search', ctx()).blocks)).toContain('Usage')
  })

  it('man documents a command with clickable examples', () => {
    const out = text(run('man search', ctx()).blocks)
    expect(out).toContain('search agents')
    expect(out).toContain('grep')
    expect(text(run('man sudo', ctx()).blocks)).toContain('Pas de manuel')
  })

  it('tree lists every project file and random opens a project', () => {
    const out = text(run('tree', ctx()).blocks)
    for (const p of PROJECTS) expect(out).toContain(`${p.slug}.md`)
    expect(text(run('random', ctx()).blocks)).toContain('Projet tiré au hasard')
  })

  it('skills accepts the patterns group', () => {
    expect(text(run('skills --patterns', ctx()).blocks)).toContain('disjoncteur')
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

describe('home-page teaser', () => {
  it('only plays commands that answer without error or side effect', () => {
    for (const locale of ['fr', 'en'] as const) {
      for (const c of TEASER_COMMANDS) {
        const r = run(c, ctx({ locale }))
        expect(r.effect, c).toBeUndefined()
        expect(r.blocks.length, c).toBeGreaterThan(0)
        expect(text(r.blocks), c).not.toContain('"tone":"error"')
      }
    }
  })
})
