'use client'

/**
 * CvTeaser — home-page section between the hero and About.
 *
 * A small terminal (under 30% of the viewport height: ~250 px of 900) that drives itself: every
 * 5 seconds it types a random command and shows the real output of the /cv
 * engine. Clicking anywhere opens the interactive terminal, starting with the
 * command currently on screen.
 *
 * - Pauses when off screen or when the tab is hidden.
 * - prefers-reduced-motion: no typing, no rotation, one static command.
 * - The animated area is aria-hidden; the card is one labelled link.
 */

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useInView, useReducedMotion } from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'
import { useGSAPReveal } from '@/hooks/useGSAPReveal'
import { useTilt3D } from '@/hooks/useTilt3D'
import { PROJECTS } from '@/content/projects'
import { PROFILE } from '@/content/profile'
import type { Locale } from '@/content/projects/types'
import { run } from '@/lib/terminal/commands'
import { TEASER_COMMANDS } from '@/lib/terminal/teaser'
import BlockView from '@/components/cv/BlockView'
import type { Context } from '@/lib/terminal/types'


const ROTATE_MS = 5000
const TYPE_MS = 45

function pickNext(current: string): string {
  const others = TEASER_COMMANDS.filter((c) => c !== current)
  return others[Math.floor(Math.random() * others.length)]
}

export default function CvTeaser() {
  const t = useTranslations('cvTeaser')
  const locale = (useLocale() === 'en' ? 'en' : 'fr') as Locale
  const reduceMotion = useReducedMotion() ?? false

  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { margin: '-15% 0px' })
  useGSAPReveal(sectionRef, { stagger: 0.1, duration: 1.0, y: 45, start: 'top 85%' })
  useTilt3D(cardRef, { maxRot: 5, lerp: 0.08, scale: 1.01 })

  const ctx: Context = useMemo(
    () => ({ locale, projects: PROJECTS, profile: PROFILE, history: [], cwd: '~' }),
    [locale],
  )

  // The first command is fixed so server and client render the same HTML.
  const [command, setCommand] = useState(TEASER_COMMANDS[0])
  const [typed, setTyped] = useState(TEASER_COMMANDS[0].length)
  const blocks = useMemo(() => (typed >= command.length ? run(command, ctx).blocks : []), [command, typed, ctx])

  const [tabVisible, setTabVisible] = useState(true)
  useEffect(() => {
    const onVisibility = () => setTabVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const active = inView && tabVisible && !reduceMotion

  // Every 5 seconds: a new random command, typed from scratch.
  useEffect(() => {
    if (!active) return
    const id = window.setInterval(() => {
      setCommand((current) => pickNext(current))
      setTyped(0)
    }, ROTATE_MS)
    return () => window.clearInterval(id)
  }, [active])

  // Typing, one character at a time.
  useEffect(() => {
    if (typed >= command.length) return
    const id = window.setTimeout(() => setTyped((n) => n + 1), TYPE_MS)
    return () => window.clearTimeout(id)
  }, [typed, command])

  const href = `/${locale}/cv?cmd=${encodeURIComponent(command)}`

  return (
    <section
      id="cv"
      ref={sectionRef}
      className="section-pad px-6 md:px-12 lg:px-20 relative overflow-hidden"
      style={{ '--term-accent': '#a78bfa' } as React.CSSProperties}
    >
      {/* Soft violet glow behind the terminal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full bg-accent/20 blur-[120px]"
      />

      {/* Section label */}
      <div className="flex items-center gap-4 mb-14 md:mb-16" data-reveal>
        <span className="font-mono text-xs text-accent tracking-widest uppercase">&gt;_ {t('section')}</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 max-w-[1600px] items-center">
        {/* Text */}
        <div>
          <h2
            data-reveal
            className="font-black text-foreground leading-tight tracking-tighter mb-6"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.75rem)' }}
          >
            {t('title')}
          </h2>
          <p data-reveal className="text-muted text-base md:text-lg leading-relaxed max-w-xl mb-8">
            {t('text')}
          </p>

          <div data-reveal className="flex flex-wrap items-center gap-3 mb-8">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted mr-1">{t('try')}</span>
            {['whoami', 'stats', 'search agents'].map((c) => (
              <Link
                key={c}
                href={`/${locale}/cv?cmd=${encodeURIComponent(c)}`}
                className="font-mono text-xs px-3 py-1.5 rounded-full border border-border/70 text-muted hover:text-accent-light hover:border-accent/60 transition-colors"
              >
                {c}
              </Link>
            ))}
          </div>

          <Link
            data-reveal
            href={`/${locale}/cv`}
            data-magnetic
            data-cursor="cta"
            className="magnetic-wrap hero-cta-pill inline-flex"
          >
            &gt;_ {t('cta')}
          </Link>
        </div>

        {/* Self-driving terminal */}
        <div data-reveal className="w-full max-w-2xl lg:justify-self-end">
          <div ref={cardRef} className="tilt-card">
            <Link
              href={href}
              aria-label={t('open')}
              className="group block rounded-xl border border-accent/30 bg-[#07060d]/90 backdrop-blur-sm overflow-hidden shadow-[0_0_80px_-20px_rgba(124,58,237,0.55)] transition-[border-color,box-shadow] duration-500 hover:border-accent/70 hover:shadow-[0_0_110px_-15px_rgba(124,58,237,0.75)]"
            >
              <div className="flex items-center gap-2 px-4 py-2 border-b border-accent/20 bg-white/[0.02]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" aria-hidden />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" aria-hidden />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" aria-hidden />
                <span className="ml-3 font-mono text-[11px] text-muted truncate">jerome@cv — {PROFILE.title[locale]}</span>
                <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-accent-light">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-light animate-pulse" aria-hidden />
                  {t('live')}
                </span>
              </div>

              <div aria-hidden="true" className="relative h-[150px] md:h-[175px] overflow-hidden px-4 md:px-5 py-3 font-mono text-[11px] md:text-[12px] leading-relaxed">
                <p className="text-foreground">
                  <span className="text-accent-light">jerome@cv:~$</span> {command.slice(0, typed)}
                  {typed < command.length || !reduceMotion ? (
                    <span className="inline-block w-[7px] h-[14px] -mb-[2px] ml-0.5 bg-accent-light animate-pulse" />
                  ) : null}
                </p>
                <div key={command} className="mt-1 cv-fade-in">
                  {blocks.map((block, i) => (
                    <BlockView key={i} block={block} interactive={false} />
                  ))}
                </div>
                {/* Fade out the overflow */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#07060d] to-transparent" />
              </div>

              <div className="flex items-center justify-between px-4 md:px-5 py-2 border-t border-accent/20 font-mono text-[10px] uppercase tracking-widest">
                <span className="text-muted">{t('hint')}</span>
                <span className="text-accent-light transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                  →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
