import { defineProject } from './types'

// Repo C:\_HUB\finance-perso, checked 2026-12-17: 30 commits, 118 it/test
// cases. 2.5 s → 0.09 s: vault note 17-lots-3-4 (Supabase was in Sydney, the
// functions in Frankfurt). The MCP connector is planned, not built: not claimed.
// Personal app, private data: no URL, no screenshots.
export default defineProject({
  slug: 'finance-perso',
  tier: 'card',
  tags: ['fullstack', 'ai'],
  status: 'live',
  accent: '#a3e635',
  icon: '💸',
  stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase (Postgres, RLS, 2FA)', 'Zod', 'Vitest', 'Tailwind 4', 'Vercel', 'PWA'],
  gallery: { type: 'none' },
  copy: {
    fr: {
      title: 'Finance Perso — une dépense notée en 5 secondes',
      category: 'Application web · PWA',
      year: '2026',
      client: 'Projet personnel · usage quotidien',
      headline: "Savoir chaque jour ce qu'il reste à dépenser — dans trois devises, depuis le téléphone.",
      description:
        "Une application installable (PWA) que j'utilise chaque jour : noter une dépense en quelques secondes, voir le « reste à dépenser aujourd'hui », suivre budgets et épargne en bahts, euros et roupies. Règle de conception : les calculs restent dans le code, l'IA ne fait jamais une addition — elle commente, le code compte. Base Supabase protégée par des règles d'accès ligne par ligne (RLS) et une double authentification, sauvegarde exportée et restauration testée avant les vraies données. Un écran mettait 2,5 s à s'afficher : la base était à Sydney et les fonctions à Francfort ; une fois les deux au même endroit, 0,09 s côté serveur.",
      architecture: 'Next.js PWA · Supabase Postgres + RLS · 2FA · Calculs en code, jamais par l’IA · Taux de change · Sauvegarde testée',
      metrics: [
        { value: '3', label: 'devises suivies (THB, EUR, IDR)' },
        { value: '118', label: 'cas de test automatisés' },
        { value: '2,5 s → 0,09 s', label: 'temps serveur après correction de région' },
        { value: '0', label: 'calcul confié à l’IA' },
      ],
    },
    en: {
      title: 'Finance Perso — log an expense in 5 seconds',
      category: 'Web app · PWA',
      year: '2026',
      client: 'Personal project · daily use',
      headline: 'Know every day what is left to spend — in three currencies, from the phone.',
      description:
        'An installable app (PWA) I use every day: log an expense in seconds, see "left to spend today", track budgets and savings in baht, euros and rupiah. Design rule: calculations stay in code, the AI never adds anything up — it comments, the code counts. Supabase database protected by row-level security and two-factor authentication, exported backup and restore tested before real data. One screen took 2.5 s: the database was in Sydney and the functions in Frankfurt; once both were in the same region, 0.09 s server-side.',
      architecture: 'Next.js PWA · Supabase Postgres + RLS · 2FA · Calculations in code, never by the AI · Exchange rates · Tested backup',
      metrics: [
        { value: '3', label: 'currencies tracked (THB, EUR, IDR)' },
        { value: '118', label: 'automated test cases' },
        { value: '2.5 s → 0.09 s', label: 'server time after fixing the region' },
        { value: '0', label: 'calculations left to the AI' },
      ],
    },
  },
})
