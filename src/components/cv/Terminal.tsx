'use client'

/**
 * Terminal — the interactive CV of /[locale]/cv.
 *
 * All logic lives in the pure engine (src/lib/terminal). This component keeps
 * the session state (output, history, folder, tutorial), renders the output
 * blocks and the side panel of commands, and adds the "live" feel:
 *   - short boot sequence on arrival,
 *   - commands clicked in the panel are typed into the prompt, then run,
 *   - output blocks appear one after the other (any key shows everything).
 * prefers-reduced-motion turns every animation off.
 *
 * Accessibility: the output is a polite live region, the prompt is a real
 * labelled <input>, every command in the output and the panel is a <button>.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useReducedMotion } from 'framer-motion'
import { track } from '@vercel/analytics'
import { PROJECTS } from '@/content/projects'
import type { Locale } from '@/content/projects/types'
import { PROFILE } from '@/content/profile'
import { complete, findCommand, run, suggestionsAfter } from '@/lib/terminal/commands'
import { bootLines, filterSections, panelSections, type PanelSection } from '@/lib/terminal/panel'
import { parse } from '@/lib/terminal/parse'
import { STRINGS } from '@/lib/terminal/strings'
import type { Block, Context, Tone } from '@/lib/terminal/types'

const TUTORIAL_KEY = 'cv-terminal-tutorial-done'
const PANEL_KEY = 'cv-terminal-panel-hidden'

/** Delay between two output blocks, in ms (boot lines are slower). */
const REVEAL_MS = 45
const BOOT_MS = 170
/** Ghost typing: per character, capped so long commands stay quick. */
const TYPE_MS = 22
const TYPE_MAX_MS = 420

interface Entry {
  id: number
  input?: string
  cwd: string
  blocks: Block[]
  /** How many blocks are visible (progressive reveal). */
  revealed: number
  boot?: boolean
}

interface Typing {
  line: string
  pos: number
  fromTutorial: boolean
}

const TONE: Record<Tone, string> = {
  default: 'text-foreground/90',
  muted: 'text-muted',
  accent: 'text-[#4ade80]',
  error: 'text-[#f87171]',
  success: 'text-[#4ade80]',
}

function textBlocks(lines: string[], first: Tone, rest: Tone): Block[] {
  return lines.map((text, i) => ({ kind: 'text' as const, text, tone: i === 0 ? first : rest }))
}

export default function Terminal({ initialLocale }: { initialLocale: Locale }) {
  const router = useRouter()
  const reduceMotion = useReducedMotion() ?? false

  const [locale, setLocale] = useState<Locale>(initialLocale)
  const [entries, setEntries] = useState<Entry[]>(() => {
    const ctx0: Context = { locale: initialLocale, projects: PROJECTS, profile: PROFILE, history: [], cwd: '~' }
    return [
      { id: 0, cwd: '~', boot: true, revealed: 0, blocks: textBlocks(bootLines(ctx0), 'muted', 'muted') },
      { id: 1, cwd: '~', revealed: 0, blocks: textBlocks(STRINGS[initialLocale].welcome, 'accent', 'muted') },
    ]
  })
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState<number | null>(null)
  const [cwd, setCwd] = useState('~')
  const [options, setOptions] = useState<string[]>([])
  const [tutorialStep, setTutorialStep] = useState<number | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [typing, setTyping] = useState<Typing | null>(null)
  const [lastRun, setLastRun] = useState<string | null>(null)
  const [panelHidden, setPanelHidden] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [filter, setFilter] = useState('')

  const inputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(2)
  const didInit = useRef(false)

  const s = STRINGS[locale]
  const steps = s.tutorial.steps
  const ctx: Context = useMemo(
    () => ({ locale, projects: PROJECTS, profile: PROFILE, history, cwd }),
    [locale, history, cwd],
  )
  const sections = useMemo(() => filterSections(panelSections(ctx), filter), [ctx, filter])
  const revealing = entries.some((e) => e.revealed < e.blocks.length)

  const revealAll = useCallback(() => {
    setEntries((list) =>
      list.some((e) => e.revealed < e.blocks.length) ? list.map((e) => ({ ...e, revealed: e.blocks.length })) : list,
    )
  }, [])

  const addEntry = useCallback(
    (entry: Omit<Entry, 'id' | 'revealed'>) => {
      setEntries((list) => [...list, { ...entry, id: nextId.current++, revealed: reduceMotion ? entry.blocks.length : 0 }])
    },
    [reduceMotion],
  )

  const execute = useCallback(
    (line: string, fromTutorial = false) => {
      const trimmed = line.trim()
      setOptions([])
      setHistoryIndex(null)
      setInput('')
      if (!trimmed) return

      const result = run(trimmed, ctx)
      const effect = result.effect
      track('cv_command', { command: findCommand(parse(trimmed).name)?.name ?? 'unknown' })

      setHistory((h) => [...h, trimmed])
      setLastRun(trimmed)
      revealAll()

      if (effect?.type === 'clear') {
        setEntries([])
        return
      }
      addEntry({ input: trimmed, cwd, blocks: result.blocks })

      switch (effect?.type) {
        case 'navigate':
          router.push(effect.href)
          break
        case 'copy':
          void navigator.clipboard?.writeText(effect.text).catch(() => undefined)
          setToast(effect.text)
          window.setTimeout(() => setToast(null), 2000)
          break
        case 'locale':
          setLocale(effect.locale)
          break
        case 'cwd':
          setCwd(effect.path)
          break
        case 'tutorial':
          setTutorialStep(0)
          setInput(STRINGS[locale].tutorial.steps[0].command)
          break
      }

      // Guided tour: advance when the expected command was run.
      if (tutorialStep !== null && (fromTutorial || trimmed === steps[tutorialStep]?.command)) {
        const next = tutorialStep + 1
        if (next >= steps.length) {
          setTutorialStep(null)
          localStorage.setItem(TUTORIAL_KEY, '1')
          track('cv_tutorial', { result: 'done' })
          addEntry({ cwd, blocks: [{ kind: 'text', text: s.tutorial.done, tone: 'success' }] })
        } else {
          setTutorialStep(next)
          setInput(steps[next].command)
        }
      }
    },
    [addEntry, ctx, cwd, locale, revealAll, router, s.tutorial.done, steps, tutorialStep],
  )

  /** Type the command into the prompt, then run it (instant when motion is reduced). */
  const runAnimated = useCallback(
    (line: string, fromTutorial = false) => {
      if (typing) return
      if (reduceMotion) {
        execute(line, fromTutorial)
        return
      }
      revealAll()
      setTyping({ line, pos: 0, fromTutorial })
    },
    [execute, reduceMotion, revealAll, typing],
  )

  const finishTyping = useCallback(() => {
    if (!typing) return false
    const t = typing
    setTyping(null)
    execute(t.line, t.fromTutorial)
    return true
  }, [execute, typing])

  // Ghost typing loop.
  useEffect(() => {
    if (!typing) return
    if (typing.pos >= typing.line.length) {
      const t = typing
      const id = window.setTimeout(() => {
        setTyping(null)
        execute(t.line, t.fromTutorial)
      }, 90)
      return () => window.clearTimeout(id)
    }
    const delay = Math.min(TYPE_MS, TYPE_MAX_MS / typing.line.length)
    const id = window.setTimeout(() => setTyping((cur) => (cur ? { ...cur, pos: cur.pos + 1 } : cur)), delay)
    return () => window.clearTimeout(id)
  }, [typing, execute])

  // Progressive reveal: one block at a time, oldest unfinished entry first.
  useEffect(() => {
    const target = entries.find((e) => e.revealed < e.blocks.length)
    if (!target) return
    const id = window.setTimeout(
      () => {
        if (reduceMotion) revealAll()
        else setEntries((list) => list.map((e) => (e.id === target.id ? { ...e, revealed: e.revealed + 1 } : e)))
      },
      reduceMotion ? 0 : target.boot ? BOOT_MS : REVEAL_MS,
    )
    return () => window.clearTimeout(id)
  }, [entries, reduceMotion, revealAll])

  // Arrival: deep link (?cmd=…) first, otherwise the guided tour on first visit.
  useEffect(() => {
    // StrictMode runs effects twice in development: run this once.
    if (didInit.current) return
    didInit.current = true
    const id = window.setTimeout(() => {
      setPanelHidden(localStorage.getItem(PANEL_KEY) === '1')
      const cmd = new URLSearchParams(window.location.search).get('cmd')
      if (cmd) {
        revealAll()
        execute(cmd)
      } else if (!localStorage.getItem(TUTORIAL_KEY)) {
        setTutorialStep(0)
        setInput(STRINGS[initialLocale].tutorial.steps[0].command)
      }
      inputRef.current?.focus()
    }, 0)
    return () => window.clearTimeout(id)
    // Run once on mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Any key while output is appearing shows everything at once.
  useEffect(() => {
    if (!revealing && !typing) return
    const onKey = () => {
      if (!finishTyping()) revealAll()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [revealing, typing, finishTyping, revealAll])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [entries])

  const skipTutorial = () => {
    setTutorialStep(null)
    setInput('')
    localStorage.setItem(TUTORIAL_KEY, '1')
    track('cv_tutorial', { result: 'skipped' })
    inputRef.current?.focus()
  }

  const togglePanel = (hidden: boolean) => {
    setPanelHidden(hidden)
    localStorage.setItem(PANEL_KEY, hidden ? '1' : '0')
  }

  const onPanelRun = (command: string) => {
    setDrawerOpen(false)
    runAnimated(command)
    inputRef.current?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (typing) {
      e.preventDefault()
      return
    }
    if (e.key === 'Enter') {
      e.preventDefault()
      execute(input)
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const res = complete(input, ctx)
      setInput(res.line)
      setOptions(res.options)
    } else if (e.key === 'ArrowUp') {
      if (history.length === 0) return
      e.preventDefault()
      const i = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(i)
      setInput(history[i])
    } else if (e.key === 'ArrowDown') {
      if (historyIndex === null) return
      e.preventDefault()
      const i = historyIndex + 1
      if (i >= history.length) {
        setHistoryIndex(null)
        setInput('')
      } else {
        setHistoryIndex(i)
        setInput(history[i])
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault()
      setEntries([])
    } else if (e.key === 'Escape' && tutorialStep !== null) {
      skipTutorial()
    }
  }

  const chips = tutorialStep === null ? suggestionsAfter(history[history.length - 1], ctx) : []
  const prompt = `jerome@cv:${cwd}$`
  const shownInput = typing ? typing.line.slice(0, typing.pos) : input

  const panelProps = {
    sections,
    filter,
    onFilter: setFilter,
    onRun: onPanelRun,
    lastRun,
    title: s.panel.title,
    placeholder: s.panel.filter,
    noMatch: s.panel.noMatch,
  }

  return (
    <main className="h-dvh bg-bg text-foreground px-3 md:px-8 py-4 md:py-6 flex flex-col">
      {/* Top bar */}
      <div className="max-w-7xl w-full mx-auto mb-3 md:mb-4 flex items-center justify-between gap-3 shrink-0 font-mono text-xs uppercase tracking-widest">
        <Link href={`/${locale}`} className="whitespace-nowrap text-muted hover:text-accent-light transition-colors">
          ← {s.ui.backToSite}
        </Link>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => runAnimated('tuto')}
            className="hidden sm:inline whitespace-nowrap text-muted hover:text-[#4ade80] transition-colors"
          >
            {s.ui.tutorialButton}
          </button>
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(true)
              track('cv_panel', { action: 'open' })
            }}
            className="lg:hidden whitespace-nowrap px-3 py-1.5 rounded-full border border-[#4ade80]/40 text-[#4ade80]"
          >
            {s.panel.open}
          </button>
          {panelHidden && (
            <button
              type="button"
              onClick={() => togglePanel(false)}
              className="hidden lg:inline text-muted hover:text-[#4ade80] transition-colors"
            >
              {s.panel.show}
            </button>
          )}
        </div>
      </div>

      <div className="max-w-7xl w-full mx-auto flex-1 min-h-0 flex gap-4">
        {/* Terminal window */}
        <section
          className="flex-1 min-w-0 min-h-0 flex flex-col rounded-xl border border-[#1f2a22] bg-[#07090a] shadow-[0_0_80px_-20px_rgba(74,222,128,0.15)] overflow-hidden"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('button, a, input') === null) {
              if (!finishTyping()) revealAll()
              inputRef.current?.focus()
            }
          }}
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1f2a22] bg-[#0b0f0c] shrink-0">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" aria-hidden />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" aria-hidden />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" aria-hidden />
            <h1 className="ml-3 font-mono text-xs text-muted truncate">jerome@cv — {PROFILE.title}</h1>
          </div>

          <div
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 md:px-6 py-5 font-mono text-[13px] md:text-sm leading-relaxed"
          >
            {entries.map((entry) => (
              <div key={entry.id} className={entry.boot ? 'mb-3' : 'mb-4'}>
                {entry.input !== undefined && (
                  <p className="text-foreground">
                    <span className="text-[#4ade80]">{`jerome@cv:${entry.cwd}$`}</span> {entry.input}
                  </p>
                )}
                {entry.blocks.slice(0, entry.revealed).map((block, i) => (
                  <BlockView key={i} block={block} onRun={runAnimated} />
                ))}
              </div>
            ))}
            {options.length > 0 && <p className="text-muted mb-2">{options.join('   ')}</p>}
            <div ref={bottomRef} />
          </div>

          {tutorialStep !== null && (
            <div className="px-4 md:px-6 py-3 border-t border-[#1f2a22] bg-[#0b120d] font-mono text-xs md:text-sm flex flex-wrap items-center gap-3 shrink-0">
              <span className="text-[#4ade80] uppercase tracking-widest text-[11px]">
                {s.tutorial.progress(tutorialStep + 1, steps.length)}
              </span>
              <span className="text-foreground/90">{steps[tutorialStep].text}</span>
              <span className="text-muted hidden md:inline">{s.tutorial.pressEnter}</span>
              <span className="ml-auto flex gap-2">
                <button
                  type="button"
                  onClick={() => runAnimated(steps[tutorialStep].command, true)}
                  className="px-3 py-1 rounded border border-[#4ade80]/50 text-[#4ade80] hover:bg-[#4ade80]/10"
                >
                  {s.tutorial.next}
                </button>
                <button
                  type="button"
                  onClick={skipTutorial}
                  className="px-3 py-1 rounded border border-border text-muted hover:text-foreground"
                >
                  {s.tutorial.skip}
                </button>
              </span>
            </div>
          )}

          <div className="px-4 md:px-6 py-3 border-t border-[#1f2a22] flex items-center gap-2 font-mono text-[13px] md:text-sm shrink-0">
            <label htmlFor="cv-terminal-input" className="text-[#4ade80] shrink-0">
              <span className="sr-only">{s.ui.inputLabel} </span>
              {prompt}
            </label>
            <input
              id="cv-terminal-input"
              ref={inputRef}
              value={shownInput}
              readOnly={typing !== null}
              onChange={(e) => {
                setInput(e.target.value)
                setOptions([])
              }}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              className="flex-1 min-w-0 bg-transparent outline-none text-foreground caret-[#4ade80]"
            />
            {revealing && !reduceMotion && (
              <span className="hidden md:inline text-[11px] text-muted shrink-0">{s.skipHint}</span>
            )}
          </div>

          {chips.length > 0 && (
            <nav aria-label={s.ui.suggestions} className="px-4 md:px-6 pb-4 flex flex-wrap gap-2 shrink-0">
              {chips.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => runAnimated(c)}
                  className="font-mono text-xs px-3 py-1.5 rounded-full border border-[#1f2a22] text-muted hover:text-[#4ade80] hover:border-[#4ade80]/50 transition-colors"
                >
                  {c}
                </button>
              ))}
            </nav>
          )}
        </section>

        {/* Side panel (desktop) */}
        {!panelHidden && (
          <aside
            aria-label={s.panel.title}
            className="hidden lg:flex w-80 shrink-0 min-h-0 flex-col rounded-xl border border-[#1f2a22] bg-[#07090a] overflow-hidden"
          >
            <CommandPanel {...panelProps} closeLabel={s.panel.hide} onClose={() => togglePanel(true)} />
          </aside>
        )}
      </div>

      {/* Side panel (mobile / tablet drawer) */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={s.panel.title}>
          <button
            type="button"
            aria-label={s.panel.close}
            className="absolute inset-0 bg-black/60"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative w-[88%] max-w-sm h-full flex flex-col bg-[#07090a] border-l border-[#1f2a22]">
            <CommandPanel {...panelProps} closeLabel={s.panel.close} onClose={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}

      {toast && (
        <p
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 font-mono text-xs px-4 py-2 rounded-full bg-[#0b120d] border border-[#4ade80]/40 text-[#4ade80]"
        >
          {s.emailCopied}
        </p>
      )}
    </main>
  )
}

function CommandPanel({
  sections,
  filter,
  onFilter,
  onRun,
  lastRun,
  title,
  placeholder,
  noMatch,
  closeLabel,
  onClose,
}: {
  sections: PanelSection[]
  filter: string
  onFilter: (v: string) => void
  onRun: (command: string) => void
  lastRun: string | null
  title: string
  placeholder: string
  noMatch: string
  closeLabel: string
  onClose: () => void
}) {
  return (
    <>
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#1f2a22] bg-[#0b0f0c] shrink-0">
        <h2 className="font-mono text-xs uppercase tracking-widest text-[#4ade80]">{title}</h2>
        <button type="button" onClick={onClose} className="font-mono text-xs text-muted hover:text-foreground" aria-label={closeLabel}>
          ✕
        </button>
      </div>
      <div className="px-4 py-3 border-b border-[#1f2a22] shrink-0">
        <input
          type="search"
          value={filter}
          onChange={(e) => onFilter(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="w-full bg-transparent border border-[#1f2a22] rounded-md px-3 py-1.5 font-mono text-xs text-foreground placeholder:text-muted/70 outline-none focus:border-[#4ade80]/50"
        />
      </div>
      <nav className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-2 py-3 font-mono">
        {sections.length === 0 && <p className="px-2 text-xs text-muted">{noMatch}</p>}
        {sections.map((section) => (
          <div key={section.id} className="mb-4">
            <h3 className="px-2 mb-1 text-[10px] uppercase tracking-widest text-muted/80">{section.title}</h3>
            <ul>
              {section.items.map((item) => {
                const active = lastRun === item.command
                return (
                  <li key={item.command}>
                    <button
                      type="button"
                      disabled={item.disabled}
                      onClick={() => onRun(item.command)}
                      aria-current={active ? 'true' : undefined}
                      className={`w-full text-left px-2 py-1.5 rounded-md transition-colors ${
                        item.disabled ? 'opacity-50 cursor-not-allowed' : active ? 'bg-[#4ade80]/10' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <span className={`block text-xs ${item.disabled ? 'text-muted' : 'text-[#4ade80]'}`}>{item.label}</span>
                      {item.hint && <span className="block text-[11px] text-muted leading-snug">{item.hint}</span>}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </>
  )
}

function BlockView({ block, onRun }: { block: Block; onRun: (line: string) => void }) {
  switch (block.kind) {
    case 'text':
      return <p className={`whitespace-pre-wrap ${TONE[block.tone ?? 'default']}`}>{block.text}</p>
    case 'heading':
      return (
        <p className="mt-3 mb-1 font-semibold text-[#4ade80]">
          {'> '}
          {block.text}
        </p>
      )
    case 'list':
      return (
        <ul className="my-1 space-y-1">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-2 text-foreground/90">
              <span className="text-[#4ade80]" aria-hidden>
                •
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
    case 'kv':
      return (
        <dl className="my-1 grid grid-cols-[minmax(7rem,max-content)_1fr] gap-x-4 gap-y-0.5">
          {block.rows.map((row, i) => (
            <div key={i} className="contents">
              <dt className="text-muted">{row.key}</dt>
              <dd className="text-foreground/90 min-w-0 break-words">
                {row.href ? (
                  <a
                    href={row.href}
                    target={row.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="underline decoration-[#4ade80]/40 hover:text-[#4ade80]"
                  >
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      )
    case 'commands':
      return (
        <ul className="my-1 space-y-0.5">
          {block.items.map((item) => (
            <li key={item.command} className="flex flex-wrap gap-x-3">
              <button type="button" onClick={() => onRun(item.command)} className="text-[#4ade80] hover:underline text-left">
                {item.command}
              </button>
              {item.description && <span className="text-muted">{item.description}</span>}
            </li>
          ))}
        </ul>
      )
    case 'link':
      return (
        <a href={block.href} className="underline hover:text-[#4ade80]">
          {block.label}
        </a>
      )
    case 'ascii':
      return <pre className="my-2 text-[#4ade80] leading-snug overflow-x-auto">{block.text}</pre>
  }
}
