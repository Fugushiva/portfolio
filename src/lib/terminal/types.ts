// Terminal engine types. The engine is pure (no React, no DOM): a command
// takes the parsed input + context and returns output blocks and an optional
// effect that the UI applies (clear the screen, navigate, copy, …).

import type { Locale, Project } from '@/content/projects/types'
import type { Profile } from '@/content/profile'

export type Tone = 'default' | 'muted' | 'accent' | 'error' | 'success'

export type Block =
  | { kind: 'text'; text: string; tone?: Tone }
  | { kind: 'heading'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'kv'; rows: { key: string; value: string; href?: string }[] }
  /** Clickable commands: clicking runs `command`. */
  | { kind: 'commands'; items: { command: string; description?: string }[] }
  | { kind: 'link'; label: string; href: string }
  | { kind: 'ascii'; text: string }

export type Effect =
  | { type: 'clear' }
  | { type: 'navigate'; href: string }
  | { type: 'copy'; text: string }
  | { type: 'tutorial' }
  | { type: 'locale'; locale: Locale }
  | { type: 'cwd'; path: string }

export interface CommandResult {
  blocks: Block[]
  effect?: Effect
}

export interface Context {
  locale: Locale
  projects: Project[]
  profile: Profile
  history: string[]
  /** Current directory for the ls / cd / cat metaphor: '~' or '~/projects'. */
  cwd: string
}

export interface ParsedInput {
  name: string
  args: string[]
  flags: Set<string>
}

export interface Command {
  name: string
  aliases?: string[]
  group: 'help' | 'profile' | 'projects' | 'contact' | 'agents' | 'fun'
  /** Hidden commands are not listed by `help` (easter eggs). */
  hidden?: boolean
  usage?: string
  /** Example lines shown by `man` (clickable). */
  examples?: string[]
  run: (input: ParsedInput, ctx: Context) => CommandResult
}
