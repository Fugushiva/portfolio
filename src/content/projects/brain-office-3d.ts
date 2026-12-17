import { defineProject } from './types'

// Numbers checked 2026-12-17 in C:\_HUB\brain-office-3d: 5 AGENT_IDS and 24
// event types in src/lib/events.ts; office.jeromedelodder.com answers 200.
// The n8n workflow count is not shown: n8n/README.md mixes workflows and tests.
// Fictional company.
export default defineProject({
  slug: 'brain-office-3d',
  tier: 'showcase',
  tags: ['agents', 'ai', 'automation', 'fullstack'],
  status: 'live',
  accent: '#f59e0b',
  icon: '🏢',
  stack: ['Next.js 16', 'React Three Fiber', 'PostgreSQL 16', 'n8n', 'Claude Haiku 5.5', 'Groq (fallback)', 'Stripe (test)', 'Server-Sent Events'],
  gallery: { type: 'none' },
  links: { live: 'https://office.jeromedelodder.com' },
  copy: {
    fr: {
      title: 'Brain Office 3D — des agents IA qui font l’administratif',
      category: 'Agents IA · Démo live',
      year: '2026',
      client: 'Projet personnel · office.jeromedelodder.com',
      headline: "Montrer l'automatisation au lieu de la raconter : cinq agents gèrent une PME, en direct.",
      description:
        "Un bureau 3D isométrique où cinq agents IA — secrétaire, commercial, archiviste, comptable, community manager — font tourner l'administratif d'une entreprise de rénovation fictive sur le cycle complet : demande, visite, devis, signature, facture, paiement, avis. La scène n'est pas une animation : chaque action d'agent vient d'un vrai workflow n8n, est écrite dans Postgres et poussée au navigateur en temps réel (LISTEN/NOTIFY puis Server-Sent Events). Le devis PDF est recalculé côté serveur et refusé à la moindre différence avec la base. Garde-fous d'une démo publique : interrupteur général, plafonds par agent, liste blanche de destinataires, journal de chaque action, données fictives uniquement, paiement Stripe en mode test. LLM : Claude Haiku 5.5 avec un modèle de secours gratuit.",
      architecture:
        'Scène React Three Fiber · Workflows n8n · Postgres LISTEN/NOTIFY → SSE · Devis recalculé côté serveur · Interrupteur + plafonds par agent · Liste blanche · Claude Haiku + secours',
      metrics: [
        { value: '5', label: 'agents IA spécialisés' },
        { value: '24', label: "types d'événements tracés" },
        { value: '7', label: 'étapes du cycle client, de la demande à l’avis' },
        { value: 'Live', label: 'démo publique en temps réel' },
      ],
    },
    en: {
      title: 'Brain Office 3D — AI agents running the back office',
      category: 'AI agents · Live demo',
      year: '2026',
      client: 'Personal project · office.jeromedelodder.com',
      headline: 'Show automation instead of describing it: five agents run a small business, live.',
      description:
        "An isometric 3D office where five AI agents — secretary, sales, archivist, accountant, community manager — run the admin of a fictional renovation company across the full cycle: request, site visit, quote, signature, invoice, payment, review. The scene is not an animation: every agent action comes from a real n8n workflow, is written to Postgres and pushed to the browser in real time (LISTEN/NOTIFY then Server-Sent Events). The PDF quote is recomputed server-side and rejected on any mismatch with the database. Public-demo guardrails: global kill switch, per-agent caps, recipient allow-list, every action logged, fictional data only, Stripe in test mode. LLM: Claude Haiku 5.5 with a free fallback model.",
      architecture:
        'React Three Fiber scene · n8n workflows · Postgres LISTEN/NOTIFY → SSE · Server-side quote check · Kill switch + per-agent caps · Allow-list · Claude Haiku + fallback',
      metrics: [
        { value: '5', label: 'specialist AI agents' },
        { value: '24', label: 'event types traced' },
        { value: '7', label: 'client-cycle steps, from request to review' },
        { value: 'Live', label: 'public real-time demo' },
      ],
    },
  },
})
