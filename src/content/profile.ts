// Profile (CV) — single source for the /cv terminal, and later the PDF CV
// and the portfolio agent. Canonical text lives in the vault (moi/cv.md and
// moi/experiences/*.md); numbers follow the corrections of 2026-12-17
// (roadmap v2, D5): 44 MCP tools measured in code, 73 DTV / ~€98k from
// Oct 1 to Dec 9 (recounted in the CRM on 2026-12-22), CRM in use
// since Oct 2026, human approval applies to AI-proposed fields (other writes
// are logged). Dates that the vault does not document are never invented:
// those entries use a free `period` label instead.
// Call-centre years and the TOEFL job are deliberately not on the portfolio
// (Jérôme, 2026-12-17); they stay in the vault for customer-service applications.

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
  /** One-line context shown under the title. */
  context?: L<string>
  highlights: L<string[]>
  stack: string[]
  /** Related project slugs (commands `project <slug>`). */
  projects?: string[]
}

export interface Education {
  title: L<string>
  school: string
  start: string
  end: string
  grade: L<string>
  note?: L<string>
  /** Extra lines (courses, internship, final project). */
  details?: L<string[]>
}

export interface SkillGroup {
  id: 'ai' | 'patterns' | 'dev' | 'automation' | 'infra' | 'field'
  label: L<string>
  items: string[]
}

export interface Profile {
  name: string
  /** Descriptive title (not a job title never held — Jérôme, 2026-12-17). */
  title: L<string>
  location: L<string>
  availability: L<string>
  email: string
  links: { site: string; github: string; linkedin: string }
  summary: L<string>
  experience: Experience[]
  education: Education[]
  skills: SkillGroup[]
  languages: { name: L<string>; level: L<string> }[]
  /** Key figures for the `stats` command; `command` opens the proof. */
  keyNumbers: { value: string; label: L<string>; command: string }[]
  /** What I can do for a company (job) or a client (freelance): `services`. */
  services: { title: L<string>; text: L<string>; command: string }[]
}

export const PROFILE: Profile = {
  name: 'Jérôme Delodder',
  title: { fr: 'Développeur IA appliquée — agents & automatisation', en: 'Applied AI Developer — agents & automation' },
  location: { fr: 'Bruxelles, Belgique', en: 'Brussels, Belgium' },
  availability: {
    fr: 'Je cherche un poste de Forward Deployed / AI Engineer à Bruxelles, ou des missions freelance · remote possible',
    en: 'Looking for a Forward Deployed / AI Engineer job in Brussels, or freelance missions · remote possible',
  },
  email: 'jerome@delodder.dev',
  links: {
    site: 'https://jeromedelodder.com',
    github: 'https://github.com/Fugushiva',
    linkedin: 'https://www.linkedin.com/in/jerome-delodder-a12b8a1b1/',
  },
  summary: {
    fr: "Je construis des applications d'IA générative et je m'assure que les gens s'en servent vraiment. En 2026, intégré à l'équipe de vente d'une agence de visas à Bangkok, j'ai construit leur CRM avec des agents Claude et je l'ai utilisé tous les jours ; avant cela, j'ai fait passer la conversion d'un funnel B2B de 1 % à 7 % avec du RAG, des sorties structurées et du routage de modèles. À l'aise dans le code comme face à des utilisateurs non techniques : six mois de vente sur le terrain et une année à former des adultes.",
    en: "I build GenAI applications and make sure people actually use them. In 2026 I sat inside a visa agency's sales team in Bangkok, built their CRM with Claude agents and used it every day; before that I lifted a B2B sales funnel's conversion from 1% to 7% with RAG, structured outputs and model routing. Comfortable both in the code and in front of non-technical users: six months of field sales and a year teaching adults.",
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
      context: {
        fr: "Conseil et vente de visas pour la Thaïlande (DTV, retraite, études, METV) auprès d'une clientèle francophone et anglophone, du premier contact au paiement.",
        en: 'Advising and selling Thai visas (DTV, retirement, education, METV) to French- and English-speaking clients, from first contact to payment.',
      },
      highlights: {
        fr: [
          '73 visas DTV vendus en 10 semaines, pour environ 98 000 € de ventes (octobre à début décembre 2026), soit environ 32 par mois ; environ 40 contacts clients par jour.',
          "CRM de vente construit seul en 10 semaines (Next.js, TypeScript, SQLite ; 251 commits), utilisé chaque jour depuis octobre 2026 : qualification instantanée du bon visa, comparateur de coût sur 5 ans face au DTV, script d'appel, recherche d'objections, environ 40 modèles de messages FR/EN, suivi des ventes face à l'objectif.",
          "7 agents Claude branchés par un serveur MCP (44 outils mesurés dans le code) : suivi, rédaction, brief avant appel, secrétaire, tri Gmail, synchro Google Sheets avec l'équipe de traitement, bibliothécaire de la base de connaissances.",
          "Garde-fous : chaque champ proposé par l'IA cite mot pour mot les paroles du client et attend une validation humaine ; les autres écritures sont journalisées ; aucune donnée client dans le code ni dans la base de connaissances.",
          "Transcription d'appels 100 % locale (faster-whisper, deux pistes audio) qui affiche la bonne réponse à l'objection pendant que le client parle ; pont WhatsApp Desktop qui prépare les réponses sans jamais envoyer seul.",
          "Playbook de vente écrit : tunnel en 7 étapes, cadence de relance (J+7, J+21, puis pause de 2–3 mois), banque de 54 réponses aux objections.",
          "Version d'équipe en ligne (Postgres / Supabase sur Vercel) construite, pas encore déployée.",
        ],
        en: [
          '73 DTV visas sold in 10 weeks, ~€98k in sales (Oct to early Dec 2026), about 32 a month; ~40 client contacts a day.',
          'Sales CRM built solo in 10 weeks (Next.js, TypeScript, SQLite; 251 commits), in daily use since Oct 2026: instant visa qualification, 5-year cost comparison against the DTV, call script, objection finder, ~40 FR/EN message templates, sales tracking against target.',
          '7 Claude agents wired in through an MCP server (44 tools, counted in the code): follow-up, drafting, pre-call brief, secretary, Gmail triage, Google Sheets sync with the processing team, knowledge-base librarian.',
          "Guardrails: every AI-proposed field quotes the client's exact words and waits for human approval; other writes are logged; no client data in the code or the knowledge base.",
          '100% local call transcription (faster-whisper, two audio channels) showing the right objection answer while the client speaks; WhatsApp Desktop bridge that drafts replies and never sends on its own.',
          'Wrote the sales playbook: 7-step funnel, follow-up cadence (D+7, D+21, then a 2–3 month hold), 54-objection answer bank.',
          'Online team version (Postgres / Supabase on Vercel) built, not yet rolled out.',
        ],
      },
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'SQLite FTS5', 'Zod', 'MCP SDK', 'Claude (Haiku / Sonnet / Opus)', 'Python', 'faster-whisper', 'Windows UI Automation'],
      projects: ['visa-crm'],
    },
    {
      id: 'salesmind',
      role: { fr: 'AI Engineer (mission)', en: 'AI Engineer (contract)' },
      company: 'SalesMind AI',
      place: { fr: 'Remote', en: 'Remote' },
      start: '2026-05',
      end: '2026-05',
      context: {
        fr: "Refonte LLM d'un funnel de vente B2B automatisé (qualification, prospection, relance) : architecture des prompts, orchestration et évaluation.",
        en: 'LLM redesign of an automated B2B sales funnel (qualification, outreach, follow-up): prompt architecture, orchestration and evaluation.',
      },
      highlights: {
        fr: [
          "Conversion en leads qualifiés de 1 % à 7 %, sur environ 2 000 prospects entrants par mois.",
          'Pipeline n8n en 9 étapes avec 4 branches parallèles (langue, accroches personnalisées, base de connaissances, points de contact), un modèle principal et un secours dédié par appel.',
          'Sorties structurées (JSON schema + Zod), exemples few-shot : taux de réponses illisibles de ~15 % à moins de 1 %.',
          'RAG sur une base de ~5 000 fiches (pgvector + embeddings) : taux de réponse aux messages ×2,4.',
          'Routage de modèles et budget de tokens : coût LLM par lead qualifié réduit d’environ 45 % ; environ 400 leads traités par semaine.',
          "Contrat de génération en 13 règles et nettoyeur déterministe après génération (liens protégés, longueur, ton) avant envoi sur LinkedIn.",
          'Volet contenu : stratégie sur 12 mois et moteur de production (1 thème par semaine → 30 pièces sur 6 canaux, design system Figma clair et sombre).',
        ],
        en: [
          'Qualified-lead conversion from 1% to 7% on ~2,000 inbound prospects a month.',
          '9-stage n8n pipeline with 4 parallel branches (language, personalised hooks, knowledge base, touchpoints), one primary model and a dedicated fallback per call.',
          'Structured outputs (JSON schema + Zod), few-shot examples: parse failures from ~15% to <1%.',
          'RAG over a ~5k-entry knowledge base (pgvector + embeddings): outreach reply rate ×2.4.',
          'Model routing and token budgets: LLM cost per qualified lead cut by ~45%; ~400 leads processed a week.',
          'A 13-rule generation contract and a deterministic post-generation sanitizer (protected links, length, tone) before LinkedIn delivery.',
          'Content side: 12-month strategy and production engine (1 theme a week → 30 pieces across 6 channels, light and dark Figma design system).',
        ],
      },
      stack: ['n8n', 'Gemini (Vertex AI)', 'LangChain', 'Supabase', 'pgvector', 'Zod', 'Python', 'Figma'],
      projects: ['salesmind-outreach', 'salesmind-content-engine'],
    },
    {
      id: 'coveeco',
      role: { fr: 'Développeur full-stack & IA', en: 'Full-Stack & AI Engineer' },
      company: 'Coveeco Resort',
      place: { fr: 'Thaïlande', en: 'Thailand' },
      start: '2025-01',
      end: '2025-07',
      context: {
        fr: "Site de réservation d'un resort de plongée haut de gamme (environ 30 chambres, environ 600 clients par mois) : plongées personnalisées et location de matériel. Construit seul, du schéma de base de données à la production.",
        en: 'Booking site for a luxury dive resort (~30 rooms, ~600 guests a month): personalised dives and equipment rental. Built solo, from database schema to production.',
      },
      highlights: {
        fr: [
          'Réservation en ligne de plongées sur mesure et de location de matériel, avec le séjour.',
          'Schéma Next.js App Router + Supabase + PostgreSQL conçu de bout en bout ; MVP en production en environ 6 semaines.',
          "Fonctions IA (Claude Sonnet, GPT-4o) pour le contenu destiné aux clients et l'automatisation des tâches de l'équipe : préparation de contenu de ~30 à ~5 minutes par tâche.",
          'Exploitation sur Vercel + Supabase : environ 80 utilisateurs par jour, pic d’environ 12 simultanés, environ 180 $ de LLM par mois.',
        ],
        en: [
          'Online booking of tailored dives and equipment rental, together with the stay.',
          'Next.js App Router + Supabase + PostgreSQL schema designed end to end; MVP in production in ~6 weeks.',
          'AI features (Claude Sonnet, GPT-4o) for guest-facing content and staff workflow automation: content prep from ~30 to ~5 minutes per task.',
          'Run on Vercel + Supabase: ~80 daily users, ~12 concurrent at peak, ~$180/month of LLM spend.',
        ],
      },
      stack: ['Next.js 14', 'TypeScript', 'Supabase', 'PostgreSQL', 'Claude Sonnet', 'GPT-4o', 'Vercel'],
    },
    {
      id: 'sportfinder',
      role: { fr: 'Développeur web (stage)', en: 'Web Developer (internship)' },
      company: 'Sportfinder',
      place: { fr: 'Bruxelles, Belgique', en: 'Brussels, Belgium' },
      start: '2024-03',
      end: '2024-06',
      context: {
        fr: "Stage de fin de formation EPFC (4 mois) dans une équipe produit de 4 développeurs, sur une application de mise en relation de sportifs.",
        en: 'EPFC graduation internship (4 months) in a 4-developer product team, on a sports-matching web app.',
      },
      highlights: {
        fr: [
          'Sujet de stage : les pages de publicité, pour que la plateforme puisse se mettre en avant, avec le suivi par Google Ads et Google Tag Manager.',
          'Pages d’erreur 404 du site.',
          'Fonctionnalités livrées de bout en bout, du schéma de base de données à l’interface, au rythme des sprints de l’équipe.',
          'Environ 8 écrans et composants d’interface (Bootstrap) et 6 contrôleurs Symfony pour la mise en relation et les profils, relus et fusionnés par l’équipe.',
          '5 tables MySQL conçues et migrées (mise en relation, profils), avec index et clés étrangères adaptés aux requêtes.',
        ],
        en: [
          'Internship topic: the advertising pages, so the platform could promote itself, with tracking through Google Ads and Google Tag Manager.',
          'The site’s 404 error pages.',
          'Features shipped end to end, from database schema to UI, at the team’s sprint pace.',
          '~8 screens and UI components (Bootstrap) and 6 Symfony controllers for matching and profiles, reviewed and merged by the team.',
          '5 MySQL tables designed and migrated (matching, profiles), with indexes and foreign keys tuned to the queries.',
        ],
      },
      stack: ['Symfony', 'PHP', 'Bootstrap', 'JavaScript', 'MySQL', 'Google Ads', 'Google Tag Manager'],
    },
    {
      id: 'epfc',
      role: { fr: 'Formateur en programmation', en: 'Programming Trainer' },
      company: 'EPFC',
      place: { fr: 'Bruxelles, Belgique', en: 'Brussels, Belgium' },
      start: '2023-09',
      end: '2024-06',
      context: {
        fr: 'Cours de rattrapage en développement web pour des adultes, donnés le soir sur 10 mois, en parallèle de mes propres études de développeur.',
        en: 'Remedial web-development classes for adults, taught in the evening over 10 months, alongside my own web-developer studies.',
      },
      highlights: {
        fr: [
          "Environ 120 heures de cours en direct : HTML, CSS, JavaScript moderne, bases de Git.",
          '6 apprenants sur 7 ont réussi l’évaluation finale.',
          'Supports de cours, exercices pratiques et séances de relecture de code, réutilisés pour les promotions suivantes.',
          "Ce que j'en retiens : transmettre son savoir est très enrichissant, mais ça ne s'improvise pas — chaque séance se prépare en amont.",
        ],
        en: [
          '~120 hours of live teaching: HTML, CSS, modern JavaScript, Git basics.',
          '6 of 7 learners passed the final assessment.',
          'Course materials, hands-on exercises and code-review sessions, reused for later cohorts.',
          'What I took from it: passing on what you know is very rewarding, but it cannot be improvised — every session is prepared upfront.',
        ],
      },
      stack: ['HTML', 'CSS', 'JavaScript', 'Git'],
    },
  ],
  education: [
    {
      title: { fr: 'Développeur web (graduat)', en: 'Web Developer (graduate programme)' },
      school: 'EPFC Bruxelles (ULB)',
      start: '2022-09',
      end: '2024-11',
      grade: { fr: 'Grande distinction', en: 'Great Distinction' },
      note: {
        fr: 'Travail de fin d’études : Sharetable, plateforme de mise en relation (Laravel, Eloquent, Blade, Tailwind CSS, MySQL), défendu en novembre 2024.',
        en: 'Final project: Sharetable, a connection platform (Laravel, Eloquent, Blade, Tailwind CSS, MySQL), defended in November 2024.',
      },
      details: {
        fr: [
          'Front-end : HTML, CSS et JavaScript pour des interfaces interactives.',
          'Back-end en PHP : sessions, authentification, échanges avec le serveur.',
          'Frameworks PHP (Laravel, Symfony) et bases de données SQL.',
          'Intégration web, sites statiques et dynamiques, veille technologique.',
          'Stage en entreprise en deuxième année, chez Sportfinder.',
        ],
        en: [
          'Front end: HTML, CSS and JavaScript for interactive interfaces.',
          'PHP back end: sessions, authentication, server communication.',
          'PHP frameworks (Laravel, Symfony) and SQL databases.',
          'Web integration, static and dynamic sites, technology watch.',
          'Company internship in the second year, at Sportfinder.',
        ],
      },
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
      items: [
        'Claude (Haiku / Sonnet / Opus)',
        'Claude Code',
        'MCP (serveurs et outils)',
        'agents & sous-agents',
        'RAG',
        'embeddings / pgvector',
        'tool use',
        'structured outputs (JSON schema + Zod)',
        'evals',
        'prompt engineering',
        'OpenAI',
        'Gemini',
        'Groq (Whisper, gpt-oss)',
        'faster-whisper (local)',
        'LangChain',
      ],
    },
    {
      id: 'patterns',
      label: { fr: 'Patterns LLM', en: 'LLM patterns' },
      items: [
        'routage par complexité (gratuit → payant)',
        'cascade de correction Zod',
        'disjoncteur',
        'mémoire des erreurs',
        'anonymisation des données personnelles (RGPD)',
        'validation humaine des champs IA',
        "séparation IA / code (l'IA ne calcule pas)",
        'modèle de secours par appel',
      ],
    },
    {
      id: 'dev',
      label: { fr: 'Développement', en: 'Engineering' },
      items: ['TypeScript', 'Next.js', 'React', 'Node.js', 'Python', 'PHP', 'Symfony', 'Laravel (Eloquent, Blade)', 'Tailwind CSS', 'Bootstrap', 'Bash', 'PostgreSQL', 'Supabase (RLS)', 'SQLite', 'MySQL', 'REST', 'Vitest', 'Three.js / React Three Fiber', 'Google Ads / Tag Manager'],
    },
    {
      id: 'automation',
      label: { fr: 'Automatisation', en: 'Automation' },
      items: ['n8n self-hosted (SDK, sous-workflows, workflows d’erreur)', 'webhooks', 'cron', 'Google APIs (Gmail, Sheets)', 'Instagram Graph API', 'LinkedIn API', 'Telegram', 'Stripe', 'Windows UI Automation'],
    },
    {
      id: 'infra',
      label: { fr: 'Infra', en: 'Infra' },
      items: ['Docker Compose', 'Caddy', 'VPS Debian (UFW, fail2ban, SSH par clé)', 'restic', 'Syncthing', 'systemd', 'Vercel', 'Cloudflare', 'Git / GitHub'],
    },
    {
      id: 'field',
      label: { fr: 'Terrain', en: 'Field' },
      items: ['découverte client', 'vente consultative', 'adoption & formation', 'documentation', 'FR · EN · NL'],
    },
  ],
  languages: [
    { name: { fr: 'Français', en: 'French' }, level: { fr: 'langue maternelle', en: 'native' } },
    { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'C1', en: 'C1' } },
    { name: { fr: 'Néerlandais', en: 'Dutch' }, level: { fr: 'B1', en: 'B1' } },
    { name: { fr: 'Thaï', en: 'Thai' }, level: { fr: 'A2', en: 'A2' } },
  ],
  keyNumbers: [
    { value: '73', label: { fr: 'visas DTV vendus en 10 semaines (~98 000 €)', en: 'DTV visas sold in 10 weeks (~€98k)' }, command: 'experience visa-center' },
    { value: '1 % → 7 %', label: { fr: 'conversion en leads qualifiés (SalesMind)', en: 'qualified-lead conversion (SalesMind)' }, command: 'experience salesmind' },
    { value: '×2,4', label: { fr: 'taux de réponse grâce au RAG (SalesMind)', en: 'reply rate with RAG (SalesMind)' }, command: 'project salesmind-outreach' },
    { value: '44', label: { fr: 'outils MCP dans mon CRM de vente', en: 'MCP tools in my sales CRM' }, command: 'project visa-crm' },
    { value: '5', label: { fr: 'agents IA dans une démo publique en direct', en: 'AI agents in a live public demo' }, command: 'project brain-office-3d' },
    { value: '4', label: { fr: 'langues : FR, EN, NL, TH', en: 'languages: FR, EN, NL, TH' }, command: 'languages' },
  ],
  services: [
    {
      title: { fr: 'Agents IA en production', en: 'AI agents in production' },
      text: {
        fr: "Des agents Claude branchés sur vos outils (serveur MCP), avec garde-fous, journal et validation humaine là où il faut.",
        en: 'Claude agents wired into your tools (MCP server), with guardrails, logging and human approval where it matters.',
      },
      command: 'project visa-crm',
    },
    {
      title: { fr: 'Automatisation n8n', en: 'n8n automation' },
      text: {
        fr: "Des workflows qui tournent seuls (leads, e-mails, veille, rapports), avec alertes d'erreur et modèles de secours.",
        en: 'Workflows that run on their own (leads, emails, monitoring, reports), with error alerts and fallback models.',
      },
      command: 'project brain-office-3d',
    },
    {
      title: { fr: 'Applications web avec IA', en: 'AI-powered web apps' },
      text: {
        fr: 'Next.js + Postgres, du schéma de base de données à la production, avec les calculs en code et le jugement à l’IA.',
        en: 'Next.js + Postgres, from database schema to production, with calculations in code and judgement left to the AI.',
      },
      command: 'experience coveeco',
    },
    {
      title: { fr: 'Déploiement terrain et formation', en: 'Field deployment and training' },
      text: {
        fr: "Je m'installe avec l'équipe, je vois où le travail bloque, je construis, je forme et je vérifie que l'outil est vraiment utilisé.",
        en: 'I sit with the team, see where the work stalls, build, train people and check the tool is actually used.',
      },
      command: 'experience epfc',
    },
  ],
}
