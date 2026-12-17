import { defineProject } from './types'

// Design facts only (vault: projects/hermes). No client delivered (Jérôme,
// 2026-12-17) and the "−97% cost" claim is not measured: neither is shown.
// 27 sub-agents confirmed by Jérôme (= the 29 files of ~/.claude/agents minus
// the 2 utility agents commit-writer and error-recorder).
export default defineProject({
  slug: 'hermes',
  tier: 'showcase',
  tags: ['agents', 'ai', 'fullstack'],
  status: 'in-progress',
  accent: '#e879f9',
  icon: '🪽',
  stack: ['Claude Code', 'Sub-agents', 'Claude Sonnet / Haiku', 'GPT-5.x', 'Nemotron', 'MiniMax', 'Zod', 'Next.js 15', 'Tailwind v4', 'Vercel'],
  gallery: { type: 'none' },
  copy: {
    fr: {
      title: 'Hermes — livrer un site avant le premier appel',
      category: 'Système multi-agents',
      year: '2026',
      client: 'Projet personnel',
      headline: 'Un pipeline de sous-agents qui fait la recherche, le plan, le site et le pitch — avec un humain aux trois points de décision.',
      description:
        "Hermes produit un vrai site vitrine, déployé, pour un prospect avant même le premier rendez-vous. Quatre phases enchaînées — Recon, Plan, Build, Pitch — confiées à 27 sous-agents spécialisés (analyse de concurrents, choix des composants, tokens de design, métadonnées, schema.org, conformité, contraste), avec trois validations humaines. Chaque tâche est classée sur 8 niveaux de complexité et routée vers le modèle le moins cher capable de la faire : modèles gratuits d'abord, puis GPT-5.x, puis Claude Sonnet. Toute sortie est validée par un schéma Zod ; en cas d'échec, une cascade de correction automatique monte d'un cran, et un disjoncteur arrête tout après trois échecs pour rendre la main. Les données personnelles sont anonymisées avant d'atteindre un modèle gratuit, et les erreurs résolues sont mémorisées pour les runs suivants.",
      architecture:
        'Recon → Plan → Build → Pitch · Sous-agents spécialisés + secours · Routage sur 8 niveaux · Cascade gratuit → GPT-5.x → Sonnet · Validation Zod · Disjoncteur · Anonymisation RGPD',
      metrics: [
        { value: '4', label: 'phases orchestrées' },
        { value: '8', label: 'niveaux de routage par complexité' },
        { value: '3', label: 'validations humaines' },
        { value: '27', label: 'sous-agents spécialisés' },
      ],
    },
    en: {
      title: 'Hermes — ship a website before the first call',
      category: 'Multi-agent system',
      year: '2026',
      client: 'Personal project',
      headline: 'A sub-agent pipeline that does the research, the plan, the site and the pitch — with a human at the three decision points.',
      description:
        "Hermes produces a real, deployed showcase website for a prospect before the first meeting. Four chained phases — Recon, Plan, Build, Pitch — handled by 27 specialist sub-agents (competitor analysis, component selection, design tokens, metadata, schema.org, compliance, contrast), with three human checkpoints. Every task is ranked on 8 complexity tiers and routed to the cheapest model able to do it: free models first, then GPT-5.x, then Claude Sonnet. Every output is validated against a Zod schema; on failure an auto-fix cascade escalates one step, and a circuit breaker stops everything after three failures and hands control back. Personal data is anonymised before it reaches a free model, and solved errors are remembered for the next runs.",
      architecture:
        'Recon → Plan → Build → Pitch · Specialist sub-agents + fallbacks · 8-tier routing · Free → GPT-5.x → Sonnet cascade · Zod validation · Circuit breaker · GDPR anonymisation',
      metrics: [
        { value: '4', label: 'orchestrated phases' },
        { value: '8', label: 'complexity routing tiers' },
        { value: '3', label: 'human checkpoints' },
        { value: '27', label: 'specialist sub-agents' },
      ],
    },
  },
})
