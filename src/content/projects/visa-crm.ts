import { defineProject } from './types'

// Numbers checked 2026-12-17: 44 registerTool calls in src/mcp/serveur.ts,
// 251 commits (2026-10-01 → 2026-12-06); 73 DTV / ~€98k from 2026-10-01 to 2026-12-09,
// recounted in the CRM on 2026-12-22,
// cleared for publication (roadmap v2, D4). No client data, no screenshots yet
// (they need a fictional demo database first).
export default defineProject({
  slug: 'visa-crm',
  tier: 'showcase',
  tags: ['agents', 'ai', 'fullstack'],
  status: 'shipped',
  accent: '#38bdf8',
  icon: '🛂',
  stack: ['Next.js 16', 'React 19', 'TypeScript', 'SQLite FTS5', 'MCP SDK', 'Claude (Haiku / Sonnet / Opus)', 'Zod', 'Python', 'faster-whisper'],
  gallery: { type: 'none' },
  copy: {
    fr: {
      title: 'Visa CRM — copilote de vente avec agents Claude',
      category: 'Agents IA · Produit terrain',
      year: '2026',
      client: 'Visa Center · Bangkok',
      headline: "Intégré à l'équipe de vente, j'ai construit l'outil dont elle avait besoin — et je m'en suis servi chaque jour.",
      description:
        "Conseiller dans une agence de visas pour la Thaïlande, j'ai vu où le travail bloquait : un tableur, des messages réécrits à la main, des relances oubliées. En 10 semaines, j'ai construit seul un CRM de vente local (Next.js, SQLite avec recherche plein texte) : qualification instantanée du bon visa, comparateur de coût sur 5 ans, script d'appel, recherche d'objections, environ 40 modèles de messages FR/EN et suivi des ventes face à l'objectif. Sept agents Claude y sont branchés par un serveur MCP : suivi, rédaction, brief avant appel, secrétaire, tri Gmail, synchronisation Google Sheets, bibliothécaire. Garde-fous : chaque champ proposé par l'IA cite mot pour mot les paroles du client et attend une validation humaine, les autres écritures sont journalisées, aucune donnée client dans le code. Autour : une transcription d'appels 100 % locale (deux pistes audio) et un pont WhatsApp Desktop qui prépare les réponses sans jamais envoyer seul.",
      architecture:
        'Next.js local · SQLite FTS5 · Serveur MCP (44 outils) · 7 agents Claude · Validation humaine des champs IA · Journal des écritures · Transcription locale',
      metrics: [
        { value: '73', label: 'visas DTV vendus en 10 semaines' },
        { value: '~98 k€', label: 'de ventes' },
        { value: '44', label: 'outils MCP (comptés dans le code)' },
        { value: '251', label: 'commits en 10 semaines' },
      ],
    },
    en: {
      title: 'Visa CRM — a sales copilot with Claude agents',
      category: 'AI agents · Field product',
      year: '2026',
      client: 'Visa Center · Bangkok',
      headline: 'Embedded in the sales team, I built the tool it needed — and used it every day.',
      description:
        "Working as an advisor in a Thai visa agency, I saw where the work stalled: a spreadsheet, messages rewritten by hand, forgotten follow-ups. In 10 weeks I built a local sales CRM solo (Next.js, SQLite with full-text search): instant visa qualification, 5-year cost comparison, call script, objection finder, ~40 FR/EN message templates and sales tracking against target. Seven Claude agents are wired in through an MCP server: follow-up, drafting, pre-call brief, secretary, Gmail triage, Google Sheets sync, knowledge-base librarian. Guardrails: every AI-proposed field quotes the client's exact words and waits for human approval, other writes are logged, no client data in the code. Around it: 100% local call transcription (two audio channels) and a WhatsApp Desktop bridge that drafts replies and never sends on its own.",
      architecture:
        'Local Next.js · SQLite FTS5 · MCP server (44 tools) · 7 Claude agents · Human approval of AI fields · Write log · Local transcription',
      metrics: [
        { value: '73', label: 'DTV visas sold in 10 weeks' },
        { value: '~€98k', label: 'in sales' },
        { value: '44', label: 'MCP tools (counted in code)' },
        { value: '251', label: 'commits in 10 weeks' },
      ],
    },
  },
})
