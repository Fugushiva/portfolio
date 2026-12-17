import { defineProject } from './types'

// Counted 2026-12-17: 29 files in ~/.claude/agents, 6 ops-* skills;
// ops-skills-workspace/iteration-2/benchmark.md (2026-12-15): pass rate
// 100% with the skills vs 74% without, 4 evals.
export default defineProject({
  slug: 'claude-tooling',
  tier: 'card',
  tags: ['agents', 'ai'],
  status: 'live',
  accent: '#d97757',
  icon: '🧰',
  stack: ['Claude Code', 'Skills', 'Sub-agents', 'Hooks', 'MCP', 'Evals', 'Haiku / Sonnet / Opus', 'GPT-5.x'],
  gallery: { type: 'none' },
  copy: {
    fr: {
      title: 'Mon atelier Claude — skills, sous-agents et évaluations',
      category: 'Outillage IA · Méthode',
      year: '2026',
      client: 'Projet personnel',
      headline: "Comment je travaille avec Claude : des outils mesurés, pas des prompts au hasard.",
      description:
        "Au fil des projets, j'ai construit mon propre atelier autour de Claude Code. Des sous-agents spécialisés avec un routeur qui classe chaque tâche par complexité et l'envoie au modèle le moins cher capable de la faire (Haiku pour le simple, GPT-5.x pour le moyen, Sonnet pour le difficile). Des skills métier, par exemple six skills « Operations Manager » (tri d'une boîte de réception, paie, recrutement, messages au fondateur…), testés comme du code : mêmes cas avec et sans le skill, critères notés à part. Des hooks qui archivent automatiquement les décisions dans mon vault, et un sous-agent qui mémorise chaque erreur résolue pour ne pas la refaire.",
      architecture: 'Routeur par complexité · Sous-agents spécialisés + secours · Skills métier · Évaluations avec et sans skill · Hooks d’archivage · Mémoire des erreurs',
      metrics: [
        { value: '29', label: 'sous-agents définis' },
        { value: '100 % / 74 %', label: 'réussite avec / sans mes skills ops (4 cas)' },
        { value: '6', label: 'skills « Operations Manager »' },
        { value: '8', label: 'niveaux de routage par complexité' },
      ],
    },
    en: {
      title: 'My Claude workshop — skills, sub-agents and evals',
      category: 'AI tooling · Method',
      year: '2026',
      client: 'Personal project',
      headline: 'How I work with Claude: measured tools, not random prompts.',
      description:
        'Project after project I built my own workshop around Claude Code. Specialist sub-agents with a router that ranks each task by complexity and sends it to the cheapest model able to do it (Haiku for simple work, GPT-5.x for medium work, Sonnet for hard work). Domain skills — for instance six "Operations Manager" skills (inbox triage, payroll, hiring, founder briefs…) — tested like code: the same cases with and without the skill, graded on separate criteria. Hooks that automatically archive decisions in my vault, and a sub-agent that remembers every solved error so it is not repeated.',
      architecture: 'Complexity router · Specialist sub-agents + fallbacks · Domain skills · With/without-skill evals · Archiving hooks · Error memory',
      metrics: [
        { value: '29', label: 'sub-agents defined' },
        { value: '100% / 74%', label: 'pass rate with / without my ops skills (4 cases)' },
        { value: '6', label: '"Operations Manager" skills' },
        { value: '8', label: 'complexity routing tiers' },
      ],
    },
  },
})
