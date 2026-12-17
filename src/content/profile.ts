// Profile (CV) — single source for the /cv terminal, and later the PDF CV
// and the portfolio agent. Canonical text lives in the vault (moi/cv.md);
// numbers here follow the corrections of 2026-12-17 (roadmap v2, D5):
// 44 MCP tools measured in code, ~70 DTV / ~€95k, CRM in use since Oct 2026,
// human approval applies to AI-proposed fields (other writes are logged).

import type { Locale } from '@/content/projects/types'

type L<T> = Record<Locale, T>

export interface Experience {
  id: string
  role: L<string>
  company: string
  place: L<string>
  start: string | null // YYYY-MM, null when the exact dates are not documented
  end: string | null // null = ongoing (or undocumented, see period)
  /** Free label used instead of dates when they are not documented. */
  period?: L<string>
  highlights: L<string[]>
  stack: string[]
}

export interface Education {
  title: L<string>
  school: string
  start: string
  end: string
  grade: L<string>
}

export interface SkillGroup {
  id: 'ai' | 'dev' | 'automation' | 'infra' | 'field'
  label: L<string>
  items: string[]
}

export interface Profile {
  name: string
  title: string
  location: L<string>
  availability: L<string>
  email: string
  links: { site: string; github: string; linkedin: string }
  summary: L<string>
  experience: Experience[]
  education: Education[]
  skills: SkillGroup[]
  languages: { name: L<string>; level: L<string> }[]
}

export const PROFILE: Profile = {
  name: 'Jérôme Delodder',
  title: 'Forward Deployed AI Engineer',
  location: { fr: 'Bruxelles, Belgique', en: 'Brussels, Belgium' },
  availability: {
    fr: 'Disponible : emploi à Bruxelles · missions freelance · remote',
    en: 'Available: job in Brussels · freelance missions · remote',
  },
  email: 'jerome@delodder.dev',
  links: {
    site: 'https://jeromedelodder.com',
    github: 'https://github.com/Fugushiva',
    linkedin: 'https://www.linkedin.com/in/jerome-delodder-a12b8a1b1/',
  },
  summary: {
    fr: "Je construis des applications d'IA générative et je m'assure que les gens s'en servent vraiment. En 2026, intégré à l'équipe de vente d'une agence de visas à Bangkok, j'ai construit leur CRM avec des agents Claude et je l'ai utilisé tous les jours ; avant cela, j'ai fait passer la conversion d'un funnel B2B de 1 % à 7 % avec du RAG, des sorties structurées et du routage de modèles. À l'aise dans le code comme face à des utilisateurs non techniques : environ 8 ans de relation client en Belgique et une année à former des adultes.",
    en: 'I build GenAI applications and make sure people actually use them. In 2026 I sat inside a visa agency\'s sales team in Bangkok, built their CRM with Claude agents and used it every day; before that I lifted a B2B sales funnel\'s conversion from 1% to 7% with RAG, structured outputs and model routing. Comfortable both in the code and in front of non-technical users: ~8 years of customer-facing work in Belgium and a year teaching adults.',
  },
  experience: [
    {
      id: 'visa-center',
      role: {
        fr: 'Conseiller visas + développeur IA interne',
        en: 'Visa Support Advisor + in-house AI builder',
      },
      company: 'Visa Center',
      place: { fr: 'Bangkok, Thaïlande', en: 'Bangkok, Thailand' },
      start: '2026-06',
      end: '2026-12',
      highlights: {
        fr: [
          'Environ 70 visas DTV vendus, pour environ 95 000 € de ventes (juin–décembre 2026), environ 40 contacts clients par jour.',
          "CRM de vente construit seul en 10 semaines (Next.js, TypeScript, SQLite ; 251 commits), utilisé chaque jour depuis octobre 2026 : qualification instantanée, comparateur de coût sur 5 ans, script d'appel, recherche d'objections, environ 40 modèles de messages FR/EN.",
          "7 agents Claude branchés par un serveur MCP (44 outils mesurés dans le code) : suivi, rédaction, brief avant appel, secrétaire, tri Gmail, synchro Google Sheets, bibliothécaire.",
          "Garde-fous : chaque champ proposé par l'IA cite mot pour mot les paroles du client et attend une validation humaine ; les autres écritures sont journalisées ; aucune donnée client dans le code.",
          'Outils Python : transcription locale des appels (faster-whisper, deux pistes audio) et pont WhatsApp Desktop qui prépare les réponses sans jamais envoyer seul.',
        ],
        en: [
          '~70 DTV visas sold, ~€95k in sales (Jun–Dec 2026), ~40 client contacts a day.',
          'Sales CRM built solo in 10 weeks (Next.js, TypeScript, SQLite; 251 commits), in daily use since Oct 2026: instant qualification, 5-year cost comparison, call script, objection finder, ~40 FR/EN message templates.',
          '7 Claude agents wired in through an MCP server (44 tools, counted in the code): follow-up, drafting, pre-call brief, secretary, Gmail triage, Google Sheets sync, knowledge-base librarian.',
          "Guardrails: every AI-proposed field quotes the client's exact words and waits for human approval; other writes are logged; no client data in the code.",
          'Python tools: local call transcription (faster-whisper, two audio channels) and a WhatsApp Desktop bridge that drafts replies and never sends on its own.',
        ],
      },
      stack: ['Next.js', 'TypeScript', 'SQLite', 'MCP SDK', 'Claude (Haiku / Sonnet / Opus)', 'Python', 'faster-whisper'],
    },
    {
      id: 'salesmind',
      role: { fr: 'AI Engineer (mission)', en: 'AI Engineer (contract)' },
      company: 'SalesMind AI',
      place: { fr: 'Remote', en: 'Remote' },
      start: '2026-05',
      end: '2026-05',
      highlights: {
        fr: [
          "Refonte LLM d'un funnel de vente B2B automatisé : conversion en leads qualifiés de 1 % à 7 %, sur environ 2 000 prospects entrants par mois.",
          'Sorties structurées (JSON schema + Zod) : taux de réponses illisibles de ~15 % à moins de 1 %.',
          'RAG sur une base de ~5 000 fiches (pgvector) : taux de réponse aux messages ×2,4.',
          'Routage de modèles : coût LLM par lead qualifié réduit d’environ 45 %.',
        ],
        en: [
          'LLM redesign of an automated B2B sales funnel: qualified-lead conversion from 1% to 7% on ~2,000 inbound prospects a month.',
          'Structured outputs (JSON schema + Zod): parse failures from ~15% to <1%.',
          'RAG over a ~5k-entry knowledge base (pgvector): outreach reply rate ×2.4.',
          'Model routing: LLM cost per qualified lead cut by ~45%.',
        ],
      },
      stack: ['n8n', 'Gemini', 'Supabase', 'pgvector', 'Zod'],
    },
    {
      id: 'coveeco',
      role: { fr: 'Développeur full-stack & IA', en: 'Full-Stack & AI Engineer' },
      company: 'Coveeco Resort',
      place: { fr: 'Thaïlande', en: 'Thailand' },
      start: '2025-01',
      end: '2025-07',
      highlights: {
        fr: [
          "Plateforme hôtelière construite seul (Next.js, Supabase, PostgreSQL), mise en production en environ 6 semaines.",
          "Fonctions IA (Claude, GPT-4o) pour l'équipe : préparation de contenu de ~30 à ~5 minutes par tâche.",
        ],
        en: [
          'Hospitality platform built solo (Next.js, Supabase, PostgreSQL), in production in ~6 weeks.',
          'AI features (Claude, GPT-4o) for staff: content prep from ~30 to ~5 minutes per task.',
        ],
      },
      stack: ['Next.js', 'Supabase', 'PostgreSQL', 'Claude', 'GPT-4o', 'Vercel'],
    },
    {
      id: 'sportfinder',
      role: { fr: 'Développeur web (stage)', en: 'Web Developer (internship)' },
      company: 'Sportfinder',
      place: { fr: 'Bruxelles, Belgique', en: 'Brussels, Belgium' },
      start: '2024-03',
      end: '2024-06',
      highlights: {
        fr: ["Fonctionnalités de bout en bout sur une app de rencontres sportives, dans une équipe de 4 développeurs."],
        en: ['End-to-end features on a sports-matching web app, in a 4-engineer team.'],
      },
      stack: ['React', 'PHP', 'MySQL'],
    },
    {
      id: 'epfc',
      role: { fr: 'Formateur en programmation', en: 'Programming Trainer' },
      company: 'EPFC',
      place: { fr: 'Bruxelles, Belgique', en: 'Brussels, Belgium' },
      start: '2023-09',
      end: '2024-06',
      highlights: {
        fr: ["Environ 120 heures de cours de développement web pour adultes ; 6 apprenants sur 7 ont réussi."],
        en: ['~120 hours teaching web development to adults; 6 of 7 passed.'],
      },
      stack: ['HTML', 'CSS', 'JavaScript', 'Git'],
    },
    {
      id: 'customer-service',
      role: { fr: 'Relation client et vente', en: 'Customer service & sales' },
      company: 'Centres d’appels (Belgique)',
      place: { fr: 'Belgique', en: 'Belgium' },
      // Exact dates not documented in the vault (moi/experiences): no invented dates.
      start: null,
      end: null,
      period: { fr: "environ 8 ans, jusqu'en 2022", en: '~8 years, until 2022' },
      highlights: {
        fr: ["Environ 8 ans de relation client et de vente par téléphone, en français et en néerlandais (dont suivi COVID et vente télécom), et examinateur TOEFL."],
        en: ['~8 years of phone customer service and sales in French and Dutch (including COVID contact tracing and telecom sales), plus TOEFL examiner.'],
      },
      stack: [],
    },
  ],
  education: [
    {
      title: { fr: 'Développeur web (graduat)', en: 'Web Developer (graduate programme)' },
      school: 'EPFC Bruxelles (ULB)',
      start: '2022-09',
      end: '2024-11',
      grade: { fr: 'Grande distinction', en: 'Great Distinction' },
    },
    {
      title: { fr: 'Management', en: 'Management' },
      school: 'EPFC Bruxelles',
      start: '2020-01',
      end: '2020-07',
      grade: { fr: 'Distinction', en: 'Distinction' },
    },
  ],
  skills: [
    {
      id: 'ai',
      label: { fr: 'IA générative', en: 'GenAI' },
      items: ['Claude (Haiku / Sonnet / Opus)', 'Claude Code', 'MCP', 'RAG', 'agents & multi-agent', 'structured outputs (Zod)', 'evals', 'model routing', 'OpenAI', 'Gemini', 'Groq'],
    },
    {
      id: 'dev',
      label: { fr: 'Développement', en: 'Engineering' },
      items: ['TypeScript', 'Next.js', 'React', 'Node.js', 'Python', 'PostgreSQL', 'Supabase', 'pgvector', 'SQLite', 'REST'],
    },
    {
      id: 'automation',
      label: { fr: 'Automatisation', en: 'Automation' },
      items: ['n8n (self-hosted)', 'webhooks', 'cron', 'Telegram / email alerts', 'Google APIs'],
    },
    {
      id: 'infra',
      label: { fr: 'Infra', en: 'Infra' },
      items: ['Docker', 'Caddy', 'VPS (Debian)', 'restic', 'Vercel', 'Cloudflare', 'Git'],
    },
    {
      id: 'field',
      label: { fr: 'Terrain', en: 'Field' },
      items: ['découverte client / client discovery', 'adoption & formation / adoption & training', 'documentation', 'FR · EN · NL'],
    },
  ],
  languages: [
    { name: { fr: 'Français', en: 'French' }, level: { fr: 'langue maternelle', en: 'native' } },
    { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'C1', en: 'C1' } },
    { name: { fr: 'Néerlandais', en: 'Dutch' }, level: { fr: 'B1', en: 'B1' } },
    { name: { fr: 'Thaï', en: 'Thai' }, level: { fr: 'A2', en: 'A2' } },
  ],
}
