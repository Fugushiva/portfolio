import { getProjectCopy } from '@/content/projects'
import type { Project } from '@/content/projects/types'
import { PROJECT_TAGS, PROJECT_TIERS } from '@/content/projects/types'
import type { Experience } from '@/content/profile'
import { closest, parse } from './parse'
import { STRINGS } from './strings'
import type { Block, Command, CommandResult, Context } from './types'

const t = (ctx: Context) => STRINGS[ctx.locale]

// ─── Formatting helpers ─────────────────────────────────────────────────────

function formatMonth(value: string, ctx: Context): string {
  const [y, m] = value.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(ctx.locale === 'fr' ? 'fr-BE' : 'en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function formatPeriod(exp: Experience, ctx: Context): string {
  if (exp.period) return exp.period[ctx.locale]
  if (!exp.start) return ''
  const start = formatMonth(exp.start, ctx)
  if (exp.end === exp.start) return start
  const end = exp.end ? formatMonth(exp.end, ctx) : t(ctx).labels.present
  return `${start} — ${end}`
}

function projectLine(p: Project, ctx: Context) {
  const copy = getProjectCopy(p, ctx.locale)
  return { command: `project ${p.slug}`, description: `${copy.title} — ${copy.headline}` }
}

function projectBlocks(p: Project, ctx: Context): Block[] {
  const s = t(ctx)
  const copy = getProjectCopy(p, ctx.locale)
  const status = s.status[p.status]
  const rows: { key: string; value: string; href?: string }[] = [
    { key: copy.category, value: `${copy.client} · ${copy.year}` },
    ...(status ? [{ key: s.labels.status, value: status }] : []),
    { key: s.labels.tags, value: p.tags.map((tag) => s.tags[tag]).join(', ') },
  ]
  if (p.links?.live) rows.push({ key: s.labels.site, value: p.links.live, href: p.links.live })
  return [
    { kind: 'heading', text: `${p.icon} ${copy.title}` },
    { kind: 'text', text: copy.headline, tone: 'accent' },
    { kind: 'kv', rows },
    { kind: 'text', text: copy.description },
    { kind: 'text', text: `${s.labels.architecture} : ${copy.architecture}`, tone: 'muted' },
    { kind: 'kv', rows: copy.metrics.map((mt) => ({ key: mt.value, value: mt.label })) },
    { kind: 'text', text: `${s.labels.stack} : ${p.stack.join(' · ')}`, tone: 'muted' },
    { kind: 'text', text: s.openProjectHint, tone: 'muted' },
  ]
}

function experienceSummary(ctx: Context): Block {
  return {
    kind: 'commands',
    items: ctx.profile.experience.map((e) => ({
      command: `experience ${e.id}`,
      description: `${formatPeriod(e, ctx)} · ${e.role[ctx.locale]} — ${e.company}`,
    })),
  }
}

// Files of the ls / cd / cat metaphor.
const ROOT_FILES = ['about.txt', 'experience.txt', 'skills.txt', 'contact.txt', 'projects/']

function readFile(name: string, ctx: Context): CommandResult | undefined {
  const file = name.replace(/^~\//, '').replace(/^\.\//, '')
  const inProjects = ctx.cwd === '~/projects'
  if (inProjects || file.startsWith('projects/')) {
    const slug = file.replace(/^projects\//, '').replace(/\.md$/, '')
    const p = ctx.projects.find((x) => x.slug === slug)
    if (p) return { blocks: projectBlocks(p, ctx) }
    if (inProjects) return undefined
  }
  switch (file) {
    case 'about.txt':
      return run('about', ctx)
    case 'experience.txt':
      return run('experience', ctx)
    case 'skills.txt':
      return run('skills', ctx)
    case 'contact.txt':
      return run('contact', ctx)
    default:
      return undefined
  }
}

// ─── Commands ───────────────────────────────────────────────────────────────

export const COMMANDS: Command[] = [
  // Help & navigation
  {
    name: 'help',
    aliases: ['?', 'aide'],
    group: 'help',
    run: (_i, ctx) => {
      const s = t(ctx)
      const blocks: Block[] = [{ kind: 'text', text: s.helpIntro }]
      for (const group of ['profile', 'projects', 'contact', 'agents', 'help'] as const) {
        blocks.push({ kind: 'heading', text: s.groups[group] })
        blocks.push({
          kind: 'commands',
          items: COMMANDS.filter((c) => c.group === group && !c.hidden).map((c) => ({
            command: c.name,
            description: s.describe[c.name],
          })),
        })
      }
      return { blocks }
    },
  },
  { name: 'tuto', aliases: ['tutorial', 'tour'], group: 'help', run: () => ({ blocks: [], effect: { type: 'tutorial' } }) },
  { name: 'clear', aliases: ['cls'], group: 'help', run: () => ({ blocks: [], effect: { type: 'clear' } }) },
  {
    name: 'history',
    group: 'help',
    run: (_i, ctx) =>
      ctx.history.length === 0
        ? { blocks: [{ kind: 'text', text: t(ctx).noHistory, tone: 'muted' }] }
        : { blocks: [{ kind: 'list', items: ctx.history.map((h, i) => `${String(i + 1).padStart(3)}  ${h}`) }] },
  },
  {
    name: 'lang',
    group: 'help',
    run: ({ args }, ctx) => {
      const target = args[0]?.toLowerCase()
      if (target !== 'fr' && target !== 'en') return { blocks: [{ kind: 'text', text: t(ctx).langUsage, tone: 'error' }] }
      return { blocks: [{ kind: 'text', text: STRINGS[target].langSwitched, tone: 'success' }], effect: { type: 'locale', locale: target } }
    },
  },
  {
    name: 'exit',
    aliases: ['quit', 'q'],
    group: 'help',
    run: (_i, ctx) => ({ blocks: [{ kind: 'text', text: t(ctx).exiting, tone: 'muted' }], effect: { type: 'navigate', href: `/${ctx.locale}` } }),
  },

  // Profile
  {
    name: 'whoami',
    group: 'profile',
    run: (_i, ctx) => {
      const s = t(ctx)
      const p = ctx.profile
      return {
        blocks: [
          { kind: 'heading', text: p.name },
          { kind: 'text', text: p.title, tone: 'accent' },
          {
            kind: 'kv',
            rows: [
              { key: s.labels.location, value: p.location[ctx.locale] },
              { key: s.labels.availability, value: p.availability[ctx.locale] },
            ],
          },
          { kind: 'commands', items: [{ command: 'about' }, { command: 'experience' }, { command: 'projects' }, { command: 'contact' }] },
        ],
      }
    },
  },
  {
    name: 'about',
    group: 'profile',
    run: (_i, ctx) => ({ blocks: [{ kind: 'text', text: ctx.profile.summary[ctx.locale] }] }),
  },
  {
    name: 'experience',
    aliases: ['exp', 'xp'],
    group: 'profile',
    usage: 'experience [id]',
    run: ({ args }, ctx) => {
      const s = t(ctx)
      if (args.length === 0) return { blocks: [{ kind: 'text', text: s.experienceHint, tone: 'muted' }, experienceSummary(ctx)] }
      const exp = ctx.profile.experience.find((e) => e.id === args[0].toLowerCase())
      if (!exp) return { blocks: [{ kind: 'text', text: s.notFoundExperience(args[0]), tone: 'error' }, experienceSummary(ctx)] }
      return {
        blocks: [
          { kind: 'heading', text: `${exp.role[ctx.locale]} — ${exp.company}` },
          { kind: 'text', text: `${formatPeriod(exp, ctx)} · ${exp.place[ctx.locale]}`, tone: 'muted' },
          { kind: 'list', items: exp.highlights[ctx.locale] },
          ...(exp.stack.length ? [{ kind: 'text' as const, text: `${s.labels.stack} : ${exp.stack.join(' · ')}`, tone: 'muted' as const }] : []),
        ],
      }
    },
  },
  {
    name: 'education',
    aliases: ['edu'],
    group: 'profile',
    run: (_i, ctx) => ({
      blocks: [
        {
          kind: 'list',
          items: ctx.profile.education.map(
            (e) => `${e.title[ctx.locale]} — ${e.school} · ${e.start.slice(0, 4)}–${e.end.slice(0, 4)} · ${e.grade[ctx.locale]}`,
          ),
        },
      ],
    }),
  },
  {
    name: 'skills',
    group: 'profile',
    usage: 'skills [--ai|--dev|--automation|--infra|--field]',
    run: ({ flags }, ctx) => {
      const s = t(ctx)
      const groups = ctx.profile.skills.filter((g) => flags.size === 0 || flags.has(g.id))
      const blocks: Block[] = []
      for (const g of groups) {
        blocks.push({ kind: 'heading', text: g.label[ctx.locale] })
        blocks.push({ kind: 'text', text: g.items.join(' · ') })
      }
      blocks.push({ kind: 'text', text: s.skillsHint, tone: 'muted' })
      return { blocks }
    },
  },
  {
    name: 'languages',
    aliases: ['langs'],
    group: 'profile',
    run: (_i, ctx) => ({
      blocks: [{ kind: 'kv', rows: ctx.profile.languages.map((l) => ({ key: l.name[ctx.locale], value: l.level[ctx.locale] })) }],
    }),
  },
  {
    name: 'neofetch',
    group: 'profile',
    run: (_i, ctx) => {
      const p = ctx.profile
      const s = t(ctx)
      // Plain ASCII only: box-drawing glyphs are not all monospaced in Geist Mono.
      const art = ['  +--------+   ', '  |  J  D  |   ', '  |  >_    |   ', '  +--------+   ', '               ', '               ']
      const info = [
        `jerome@delodder`,
        '───────────────',
        `${p.title}`,
        `${s.labels.location} : ${p.location[ctx.locale]}`,
        `Projects : ${ctx.projects.length}`,
        `Stack : TypeScript · Next.js · Python · n8n · MCP`,
      ]
      const lines = art.map((a, i) => `${a}${info[i] ?? ''}`)
      return { blocks: [{ kind: 'ascii', text: lines.join('\n') }] }
    },
  },

  // Projects
  {
    name: 'projects',
    aliases: ['work', 'portfolio'],
    group: 'projects',
    usage: 'projects [--tag <tag>]',
    run: ({ args, flags }, ctx) => {
      const s = t(ctx)
      if (flags.has('tag')) {
        const tag = args[0]?.toLowerCase()
        const valid = PROJECT_TAGS.find((x) => x === tag)
        if (!valid) return { blocks: [{ kind: 'text', text: s.usage(`projects --tag ${PROJECT_TAGS.join('|')}`), tone: 'error' }] }
        const list = ctx.projects.filter((p) => p.tags.includes(valid))
        if (list.length === 0) return { blocks: [{ kind: 'text', text: s.noProjectForTag(tag!), tone: 'muted' }] }
        return {
          blocks: [
            { kind: 'text', text: s.projectsFiltered(s.tags[valid], list.length) },
            { kind: 'commands', items: list.map((p) => projectLine(p, ctx)) },
          ],
        }
      }
      const blocks: Block[] = [{ kind: 'text', text: s.projectsIntro(ctx.projects.length) }]
      for (const tier of PROJECT_TIERS) {
        const list = ctx.projects.filter((p) => p.tier === tier)
        if (list.length === 0) continue
        blocks.push({ kind: 'heading', text: s.tiers[tier] })
        blocks.push({ kind: 'commands', items: list.map((p) => projectLine(p, ctx)) })
      }
      return { blocks }
    },
  },
  {
    name: 'project',
    aliases: ['open'],
    group: 'projects',
    usage: 'project <name>',
    run: ({ args }, ctx) => {
      const s = t(ctx)
      if (args.length === 0) return run('projects', ctx)
      const slug = args[0].toLowerCase().replace(/\.md$/, '')
      const p = ctx.projects.find((x) => x.slug === slug)
      if (p) return { blocks: projectBlocks(p, ctx) }
      const guess = closest(slug, ctx.projects.map((x) => x.slug), 3)
      return {
        blocks: [
          { kind: 'text', text: s.notFoundProject(slug), tone: 'error' },
          ...(guess ? [{ kind: 'commands' as const, items: [{ command: `project ${guess}`, description: s.didYouMean(guess) }] }] : []),
        ],
      }
    },
  },
  {
    name: 'ls',
    aliases: ['dir'],
    group: 'projects',
    run: ({ args }, ctx) => {
      const target = args[0]?.replace(/\/$/, '') ?? ''
      const inProjects = ctx.cwd === '~/projects' ? target !== '..' : target === 'projects' || target === '~/projects'
      if (inProjects) return { blocks: [{ kind: 'commands', items: ctx.projects.map((p) => ({ command: `cat ${ctx.cwd === '~/projects' ? '' : 'projects/'}${p.slug}.md` })) }] }
      return { blocks: [{ kind: 'commands', items: ROOT_FILES.map((f) => ({ command: f.endsWith('/') ? `cd ${f.slice(0, -1)}` : `cat ${f}` })) }] }
    },
  },
  {
    name: 'cd',
    group: 'projects',
    run: ({ args }, ctx) => {
      const target = (args[0] ?? '~').replace(/\/$/, '')
      if (['~', '..', '/', '~/'].includes(target)) return { blocks: [], effect: { type: 'cwd', path: '~' } }
      if (target === 'projects' || target === '~/projects') return { blocks: [], effect: { type: 'cwd', path: '~/projects' } }
      return { blocks: [{ kind: 'text', text: t(ctx).noSuchDir(target), tone: 'error' }] }
    },
  },
  {
    name: 'pwd',
    group: 'projects',
    hidden: true,
    run: (_i, ctx) => ({ blocks: [{ kind: 'text', text: ctx.cwd.replace('~', '/home/jerome') }] }),
  },
  {
    name: 'cat',
    aliases: ['less', 'more'],
    group: 'projects',
    run: ({ args }, ctx) => {
      if (args.length === 0) return { blocks: [{ kind: 'text', text: t(ctx).usage('cat <file>'), tone: 'error' }] }
      return readFile(args[0], ctx) ?? { blocks: [{ kind: 'text', text: t(ctx).noSuchFile(args[0]), tone: 'error' }] }
    },
  },
  {
    name: 'stack',
    group: 'projects',
    run: (_i, ctx) => {
      const usage = new Map<string, string[]>()
      for (const p of ctx.projects) {
        for (const tech of p.stack) {
          const list = usage.get(tech) ?? []
          list.push(getProjectCopy(p, ctx.locale).title)
          usage.set(tech, list)
        }
      }
      const rows = [...usage.entries()]
        .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
        .slice(0, 18)
        .map(([tech, list]) => ({ key: tech, value: list.join(', ') }))
      return { blocks: [{ kind: 'text', text: t(ctx).stackIntro }, { kind: 'kv', rows }] }
    },
  },

  // Contact
  {
    name: 'contact',
    group: 'contact',
    run: (_i, ctx) => {
      const s = t(ctx)
      const p = ctx.profile
      return {
        blocks: [
          { kind: 'text', text: s.contactIntro },
          {
            kind: 'kv',
            rows: [
              { key: s.labels.email, value: p.email, href: `mailto:${p.email}` },
              { key: s.labels.linkedin, value: 'linkedin.com/in/jerome-delodder', href: p.links.linkedin },
              { key: s.labels.github, value: 'github.com/Fugushiva', href: p.links.github },
              { key: s.labels.site, value: 'jeromedelodder.com', href: p.links.site },
            ],
          },
          { kind: 'commands', items: [{ command: 'email', description: s.describe.email }, { command: 'hire', description: s.describe.hire }] },
        ],
      }
    },
  },
  {
    name: 'email',
    aliases: ['mail'],
    group: 'contact',
    run: (_i, ctx) => ({ blocks: [{ kind: 'text', text: t(ctx).emailCopied, tone: 'success' }], effect: { type: 'copy', text: ctx.profile.email } }),
  },
  {
    name: 'pdf',
    aliases: ['cv', 'resume'],
    group: 'contact',
    run: (_i, ctx) => ({ blocks: [{ kind: 'text', text: t(ctx).pdfSoon, tone: 'muted' }] }),
  },
  {
    name: 'hire',
    group: 'contact',
    run: (_i, ctx) => ({ blocks: [], effect: { type: 'navigate', href: `/${ctx.locale}#contact` } }),
  },

  // Agents (phase 5 of the roadmap — not wired yet)
  { name: 'ask', group: 'agents', usage: 'ask "<question>"', run: (_i, ctx) => ({ blocks: [{ kind: 'text', text: t(ctx).agentSoon, tone: 'muted' }] }) },
  { name: 'match', group: 'agents', run: (_i, ctx) => ({ blocks: [{ kind: 'text', text: t(ctx).matchSoon, tone: 'muted' }] }) },

  // Easter eggs
  { name: 'sudo', group: 'fun', hidden: true, run: (_i, ctx) => ({ blocks: [{ kind: 'text', text: t(ctx).sudo, tone: 'accent' }] }) },
  { name: 'coffee', group: 'fun', hidden: true, run: (_i, ctx) => ({ blocks: [{ kind: 'text', text: t(ctx).coffee }] }) },
  { name: 'rm', group: 'fun', hidden: true, run: (_i, ctx) => ({ blocks: [{ kind: 'text', text: t(ctx).rm, tone: 'error' }] }) },
]

const BY_NAME = new Map<string, Command>()
for (const c of COMMANDS) {
  BY_NAME.set(c.name, c)
  for (const a of c.aliases ?? []) BY_NAME.set(a, c)
}

export function findCommand(name: string): Command | undefined {
  return BY_NAME.get(name.toLowerCase())
}

/** Run one command line. Never throws: unknown input returns a helpful error. */
export function run(line: string, ctx: Context): CommandResult {
  const input = parse(line)
  if (!input.name) return { blocks: [] }
  const command = findCommand(input.name)
  if (command) return command.run(input, ctx)
  const s = t(ctx)
  const guess = closest(input.name, COMMANDS.filter((c) => !c.hidden).map((c) => c.name))
  return {
    blocks: [
      { kind: 'text', text: s.unknown(input.name), tone: 'error' },
      ...(guess ? [{ kind: 'commands' as const, items: [{ command: guess, description: s.didYouMean(guess) }] }] : []),
    ],
  }
}

/** Tab completion: returns the completed line and the remaining options. */
export function complete(line: string, ctx: Context): { line: string; options: string[] } {
  const endsWithSpace = /\s$/.test(line)
  const tokens = line.trimStart().split(/\s+/)
  if (tokens.length <= 1 && !endsWithSpace) {
    const prefix = (tokens[0] ?? '').toLowerCase()
    const names = COMMANDS.filter((c) => !c.hidden).map((c) => c.name)
    return finish(line, prefix, names.filter((n) => n.startsWith(prefix)), '')
  }
  const cmd = findCommand(tokens[0])
  const prefix = endsWithSpace ? '' : (tokens[tokens.length - 1] ?? '').toLowerCase()
  const head = endsWithSpace ? line : line.slice(0, line.length - prefix.length)
  let candidates: string[] = []
  if (cmd?.name === 'project') candidates = ctx.projects.map((p) => p.slug)
  else if (cmd?.name === 'experience') candidates = ctx.profile.experience.map((e) => e.id)
  else if (cmd?.name === 'cat') candidates = ctx.cwd === '~/projects' ? ctx.projects.map((p) => `${p.slug}.md`) : [...ROOT_FILES.filter((f) => !f.endsWith('/')), ...ctx.projects.map((p) => `projects/${p.slug}.md`)]
  else if (cmd?.name === 'cd') candidates = ['projects', '~', '..']
  else if (cmd?.name === 'lang') candidates = ['fr', 'en']
  else if (cmd?.name === 'skills') candidates = ctx.profile.skills.map((g) => `--${g.id}`)
  return finish(line, prefix, candidates.filter((c) => c.startsWith(prefix)), head)
}

function finish(line: string, prefix: string, matches: string[], head: string) {
  if (matches.length === 0) return { line, options: [] }
  if (matches.length === 1) return { line: `${head}${matches[0]} `, options: [] }
  // Longest common prefix of the matches.
  let common = matches[0]
  for (const m of matches) while (!m.startsWith(common)) common = common.slice(0, -1)
  return { line: common.length > prefix.length ? `${head}${common}` : line, options: matches }
}

/** Clickable suggestions under the prompt, depending on the last command. */
export function suggestionsAfter(lastCommand: string | undefined, ctx: Context): string[] {
  const name = lastCommand ? findCommand(parse(lastCommand).name)?.name : undefined
  const showcase = ctx.projects.find((p) => p.tier === 'showcase') ?? ctx.projects[0]
  switch (name) {
    case 'whoami':
    case 'about':
      return ['experience', 'projects', 'skills', 'contact']
    case 'projects':
    case 'ls':
      return [`project ${showcase.slug}`, 'projects --tag agents', 'stack', 'contact']
    case 'project':
    case 'cat':
      return ['projects', 'experience', 'contact', 'help']
    case 'experience':
      return ['experience visa-center', 'education', 'skills', 'projects']
    case 'contact':
      return ['email', 'hire', 'projects', 'help']
    default:
      return ['whoami', 'projects', 'experience', 'contact', 'help']
  }
}
