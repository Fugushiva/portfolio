'use client'

/**
 * BlockView — renders one output block of the terminal engine.
 *
 * Shared by the /cv terminal (green) and the home-page teaser (violet): the
 * accent comes from the CSS variable `--term-accent` set by the parent.
 * `interactive={false}` renders commands as plain text, for places where the
 * whole card is already a link (nested buttons inside a link are invalid).
 */

import type { Block, Tone } from '@/lib/terminal/types'

const ACCENT = 'text-[color:var(--term-accent)]'

const TONE: Record<Tone, string> = {
  default: 'text-foreground/90',
  muted: 'text-muted',
  accent: ACCENT,
  error: 'text-[#f87171]',
  success: ACCENT,
}

export default function BlockView({
  block,
  onRun,
  interactive = true,
}: {
  block: Block
  onRun?: (line: string) => void
  interactive?: boolean
}) {
  switch (block.kind) {
    case 'text':
      return <p className={`whitespace-pre-wrap ${TONE[block.tone ?? 'default']}`}>{block.text}</p>
    case 'heading':
      return (
        <p className={`mt-3 mb-1 font-semibold ${ACCENT}`}>
          {'> '}
          {block.text}
        </p>
      )
    case 'list':
      return (
        <ul className="my-1 space-y-1">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-2 text-foreground/90">
              <span className={ACCENT} aria-hidden>
                •
              </span>
              <span className="whitespace-pre-wrap">{item}</span>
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
                {row.href && interactive ? (
                  <a
                    href={row.href}
                    target={row.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="underline decoration-white/30 hover:text-[color:var(--term-accent)]"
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
              {interactive ? (
                <button type="button" onClick={() => onRun?.(item.command)} className={`${ACCENT} hover:underline text-left`}>
                  {item.command}
                </button>
              ) : (
                <span className={ACCENT}>{item.command}</span>
              )}
              {item.description && <span className="text-muted">{item.description}</span>}
            </li>
          ))}
        </ul>
      )
    case 'link':
      return interactive ? (
        <a href={block.href} className="underline hover:text-[color:var(--term-accent)]">
          {block.label}
        </a>
      ) : (
        <span className="underline">{block.label}</span>
      )
    case 'ascii':
      return <pre className={`my-2 leading-snug overflow-x-auto ${ACCENT}`}>{block.text}</pre>
  }
}
