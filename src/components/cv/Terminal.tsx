'use client'

/**
 * Terminal — the interactive CV of /[locale]/cv.
 *
 * All logic lives in the pure engine (src/lib/terminal). This component only
 * keeps the session state (output, history, folder, tutorial) and renders the
 * output blocks. Accessibility: the output is a polite live region, the prompt
 * is a real labelled <input>, every command in the output is a real <button>.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { PROJECTS } from '@/content/projects'
import type { Locale } from '@/content/projects/types'
import { PROFILE } from '@/content/profile'
import { complete, run, suggestionsAfter } from '@/lib/terminal/commands'
import { STRINGS } from '@/lib/terminal/strings'
import type { Block, Context, Tone } from '@/lib/terminal/types'

const TUTORIAL_KEY = 'cv-terminal-tutorial-done'

interface Entry {
  id: number
  input?: string
  cwd: string
  blocks: Block[]
}

const TONE: Record<Tone, string> = {
  default: 'text-foreground/90',
  muted: 'text-muted',
  accent: 'text-[#4ade80]',
  error: 'text-[#f87171]',
  success: 'text-[#4ade80]',
}

function welcomeEntry(locale: Locale): Entry {
  return {
    id: 0,
    cwd: '~',
    blocks: STRINGS[locale].welcome.map((text, i) => ({
      kind: 'text' as const,
      text,
      tone: i === 0 ? ('accent' as const) : ('muted' as const),
    })),
  }
}

export default function Terminal({ initialLocale }: { initialLocale: Locale }) {
  const router = useRouter()
  const [locale, setLocale] = useState<Locale>(initialLocale)
  const [entries, setEntries] = useState<Entry[]>(() => [welcomeEntry(initialLocale)])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState<number | null>(null)
  const [cwd, setCwd] = useState('~')
  const [options, setOptions] = useState<string[]>([])
  const [tutorialStep, setTutorialStep] = useState<number | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const inputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(1)
  const didInit = useRef(false)

  const s = STRINGS[locale]
  const steps = s.tutorial.steps
  const ctx: Context = useMemo(
    () => ({ locale, projects: PROJECTS, profile: PROFILE, history, cwd }),
    [locale, history, cwd],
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
      const entry: Entry = { id: nextId.current++, input: trimmed, cwd, blocks: result.blocks }

      setHistory((h) => [...h, trimmed])

      if (effect?.type === 'clear') {
        setEntries([])
        return
      }
      setEntries((e) => [...e, entry])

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
          setEntries((e) => [...e, { id: nextId.current++, cwd, blocks: [{ kind: 'text', text: s.tutorial.done, tone: 'success' }] }])
        } else {
          setTutorialStep(next)
          setInput(steps[next].command)
        }
      }
    },
    [ctx, cwd, locale, router, s.tutorial.done, steps, tutorialStep],
  )

  // First visit: deep link (?cmd=…) first, otherwise the guided tour.
  useEffect(() => {
    // StrictMode runs effects twice in development: run the deep link once.
    if (didInit.current) return
    didInit.current = true
    const params = new URLSearchParams(window.location.search)
    const cmd = params.get('cmd')
    if (cmd) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off read of the URL on mount
      execute(cmd)
    } else if (!localStorage.getItem(TUTORIAL_KEY)) {
      setTutorialStep(0)
      setInput(STRINGS[initialLocale].tutorial.steps[0].command)
    }
    inputRef.current?.focus()
    // Run once on mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [entries])

  const skipTutorial = () => {
    setTutorialStep(null)
    setInput('')
    localStorage.setItem(TUTORIAL_KEY, '1')
    inputRef.current?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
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

  const lastCommand = history[history.length - 1]
  const chips = tutorialStep === null ? suggestionsAfter(lastCommand, ctx) : []
  const prompt = `jerome@cv:${cwd}$`

  return (
    <main className="h-dvh bg-bg text-foreground px-3 md:px-10 py-4 md:py-8 flex flex-col">
      <div className="max-w-5xl w-full mx-auto mb-4 flex items-center justify-between gap-4 shrink-0">
        <Link
          href={`/${locale}`}
          className="font-mono text-xs uppercase tracking-widest text-muted hover:text-accent-light transition-colors"
        >
          ← {s.ui.backToSite}
        </Link>
        <button
          type="button"
          onClick={() => execute('tuto')}
          className="font-mono text-xs uppercase tracking-widest text-muted hover:text-[#4ade80] transition-colors"
        >
          {s.ui.tutorialButton}
        </button>
      </div>

      <section
        className="max-w-5xl w-full mx-auto flex-1 min-h-0 flex flex-col rounded-xl border border-[#1f2a22] bg-[#07090a] shadow-[0_0_80px_-20px_rgba(74,222,128,0.15)] overflow-hidden"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('button, a') === null) inputRef.current?.focus()
        }}
      >
        {/* Window bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1f2a22] bg-[#0b0f0c]">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" aria-hidden />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" aria-hidden />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" aria-hidden />
          <h1 className="ml-3 font-mono text-xs text-muted truncate">jerome@cv — {PROFILE.title}</h1>
        </div>

        {/* Output */}
        <div
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 md:px-6 py-5 font-mono text-[13px] md:text-sm leading-relaxed"
        >
          {entries.map((entry) => (
            <div key={entry.id} className="mb-4">
              {entry.input !== undefined && (
                <p className="text-foreground">
                  <span className="text-[#4ade80]">{`jerome@cv:${entry.cwd}$`}</span> {entry.input}
                </p>
              )}
              {entry.blocks.map((block, i) => (
                <BlockView key={i} block={block} onRun={execute} />
              ))}
            </div>
          ))}
          {options.length > 0 && (
            <p className="text-muted mb-2">{options.join('   ')}</p>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Guided tour */}
        {tutorialStep !== null && (
          <div className="px-4 md:px-6 py-3 border-t border-[#1f2a22] bg-[#0b120d] font-mono text-xs md:text-sm flex flex-wrap items-center gap-3">
            <span className="text-[#4ade80] uppercase tracking-widest text-[11px]">
              {s.tutorial.progress(tutorialStep + 1, steps.length)}
            </span>
            <span className="text-foreground/90">{steps[tutorialStep].text}</span>
            <span className="text-muted hidden md:inline">{s.tutorial.pressEnter}</span>
            <span className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={() => execute(steps[tutorialStep].command, true)}
                className="px-3 py-1 rounded border border-[#4ade80]/50 text-[#4ade80] hover:bg-[#4ade80]/10"
              >
                {s.tutorial.next}
              </button>
              <button type="button" onClick={skipTutorial} className="px-3 py-1 rounded border border-border text-muted hover:text-foreground">
                {s.tutorial.skip}
              </button>
            </span>
          </div>
        )}

        {/* Prompt */}
        <div className="px-4 md:px-6 py-3 border-t border-[#1f2a22] flex items-center gap-2 font-mono text-[13px] md:text-sm">
          <label htmlFor="cv-terminal-input" className="text-[#4ade80] shrink-0">
            <span className="sr-only">{s.ui.inputLabel} </span>
            {prompt}
          </label>
          <input
            id="cv-terminal-input"
            ref={inputRef}
            value={input}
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
        </div>

        {/* Suggestions (main input method on mobile) */}
        {chips.length > 0 && (
          <nav aria-label={s.ui.suggestions} className="px-4 md:px-6 pb-4 flex flex-wrap gap-2">
            {chips.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => execute(c)}
                className="font-mono text-xs px-3 py-1.5 rounded-full border border-[#1f2a22] text-muted hover:text-[#4ade80] hover:border-[#4ade80]/50 transition-colors"
              >
                {c}
              </button>
            ))}
          </nav>
        )}
      </section>

      {toast && (
        <p role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 font-mono text-xs px-4 py-2 rounded-full bg-[#0b120d] border border-[#4ade80]/40 text-[#4ade80]">
          {s.emailCopied}
        </p>
      )}
    </main>
  )
}

function BlockView({ block, onRun }: { block: Block; onRun: (line: string) => void }) {
  switch (block.kind) {
    case 'text':
      return <p className={`whitespace-pre-wrap ${TONE[block.tone ?? 'default']}`}>{block.text}</p>
    case 'heading':
      return <p className="mt-3 mb-1 text-[#4ade80] font-semibold">{'> '}{block.text}</p>
    case 'list':
      return (
        <ul className="my-1 space-y-1">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-2 text-foreground/90">
              <span className="text-[#4ade80]" aria-hidden>•</span>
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
                  <a href={row.href} target={row.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="underline decoration-[#4ade80]/40 hover:text-[#4ade80]">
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
