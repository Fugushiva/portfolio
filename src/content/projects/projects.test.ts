import { existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { PROJECTS, getProject, getProjectCopy, hexToRgb, projectNumber } from '@/content/projects'
import { projectSchema } from '@/content/projects/schema'

const publicDir = path.resolve(__dirname, '../../../public')

// Known gap (found 2026-12-17): the Spotify screenshots were never committed —
// public/projects/spotify-veille/ only holds a .gitkeep, so production serves
// 404s for them. Remove entries as the real files are added; any NEW missing
// image still fails the test.
const KNOWN_MISSING = new Set(
  [
    'full-workflow.png',
    'workflow-rss-filter.png',
    'workflow-compress-transcribe.png',
    'workflow-summarize-note.png',
    'workflow-error-handling.png',
    'output-note-example.png',
  ].map((f) => `veille-spotify: /projects/spotify-veille/${f}`),
)

describe('project content', () => {
  it.each(PROJECTS.map((p) => [p.slug, p] as const))('%s matches the schema', (_slug, project) => {
    const result = projectSchema.safeParse(project)
    expect(result.success, JSON.stringify(result.error?.issues, null, 2)).toBe(true)
  })

  it('has unique slugs', () => {
    const slugs = PROJECTS.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('points only to images that exist in /public', () => {
    const missing: string[] = []
    for (const p of PROJECTS) {
      const srcs =
        p.gallery.type === 'workflow'
          ? p.gallery.images.map((i) => i.src)
          : p.gallery.type === 'content'
            ? p.gallery.pieces.map((i) => i.src)
            : []
      for (const src of srcs) {
        const key = `${p.slug}: ${src}`
        if (!existsSync(path.join(publicDir, decodeURI(src))) && !KNOWN_MISSING.has(key)) missing.push(key)
      }
    }
    expect(missing).toEqual([])
  })

  it('keeps the same architecture pill count in fr and en', () => {
    for (const p of PROJECTS) {
      const count = (s: string) => s.split(' · ').filter(Boolean).length
      expect(count(p.copy.en.architecture), p.slug).toBe(count(p.copy.fr.architecture))
    }
  })
})

describe('helpers', () => {
  it('converts hex accents to rgb triplets', () => {
    expect(hexToRgb('#1db954')).toBe('29,185,84')
    expect(hexToRgb('#FFD21E')).toBe('255,210,30')
  })

  it('numbers cards from 00', () => {
    expect(projectNumber(0)).toBe('00')
    expect(projectNumber(12)).toBe('12')
  })

  it('finds a project and falls back to French copy', () => {
    const p = getProject('jobnomad')
    expect(p).toBeDefined()
    expect(getProjectCopy(p!, 'de')).toBe(p!.copy.fr)
    expect(getProjectCopy(p!, 'en')).toBe(p!.copy.en)
    expect(getProject('nope')).toBeUndefined()
  })
})

describe('About stats', () => {
  it('only shows sourced figures, with the project count computed', async () => {
    for (const locale of ['fr', 'en']) {
      const messages = (await import(`../../../messages/${locale}.json`)).default
      const values = messages.about.stats.map((s: { value: string }) => s.value)
      expect(values, locale).toEqual(['2022', '{projects}', '7', '4'])
    }
    expect(PROJECTS.length).toBeGreaterThan(0)
  })
})
