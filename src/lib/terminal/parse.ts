import type { ParsedInput } from './types'

/** Split a command line into tokens, keeping "quoted strings" together. */
export function tokenize(line: string): string[] {
  const tokens: string[] = []
  const re = /"([^"]*)"|'([^']*)'|(\S+)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(line)) !== null) {
    tokens.push(m[1] ?? m[2] ?? m[3])
  }
  return tokens
}

/** `projects --tag agents` → { name: 'projects', args: ['agents'], flags: {'tag'} } */
export function parse(line: string): ParsedInput {
  const [first = '', ...rest] = tokenize(line.trim())
  const args: string[] = []
  const flags = new Set<string>()
  for (const token of rest) {
    if (token.startsWith('--') && token.length > 2) flags.add(token.slice(2).toLowerCase())
    else if (token.startsWith('-') && token.length > 1 && !/^-\d/.test(token)) flags.add(token.slice(1).toLowerCase())
    else args.push(token)
  }
  return { name: first.toLowerCase(), args, flags }
}

/** Classic edit distance, used to suggest a command after a typo. */
export function levenshtein(a: string, b: string): number {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) dp[0][j] = j
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      )
    }
  }
  return dp[a.length][b.length]
}

/** Closest candidate within `max` edits, or undefined. */
export function closest(word: string, candidates: string[], max = 2): string | undefined {
  let best: string | undefined
  let bestDistance = max + 1
  for (const c of candidates) {
    const d = levenshtein(word, c)
    if (d < bestDistance) {
      best = c
      bestDistance = d
    }
  }
  return bestDistance <= max ? best : undefined
}
