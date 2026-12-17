import { defineProject } from './types'

// Repo C:\_HUB\_WORK\_personal\pegasus: 10 commits, last on 2026-05-08.
export default defineProject({
  slug: 'pegasus',
  tier: 'lab',
  tags: ["fullstack"],
  status: 'paused',
  accent: '#94a3b8',
  icon: '🐎',
  stack: ["Next.js", "TypeScript", "Markdown", "GitHub API"],
  gallery: { type: 'none' },
  copy: {
    "fr": {
      "title": "Pegasus — gouverner ses projets en Markdown",
      "category": "Outil · Prototype",
      "year": "2026",
      "client": "Projet personnel",
      "headline": "Chaque projet est un dossier de fichiers Markdown, et Pegasus se gère lui-même.",
      "description": "Prototype d'outil de pilotage : chaque projet est un dossier (roadmap, stack, problèmes rencontrés, notes), lu et édité depuis une interface Next.js, avec les derniers commits GitHub de chaque projet. Pegasus est lui-même suivi dans Pegasus.",
      "architecture": "Système de fichiers comme source de vérité · Édition Markdown · Commits GitHub en cache",
      "metrics": [
        {
          "value": "1",
          "label": "dossier Markdown par projet"
        }
      ]
    },
    "en": {
      "title": "Pegasus — run your projects in Markdown",
      "category": "Tool · Prototype",
      "year": "2026",
      "client": "Personal project",
      "headline": "Each project is a folder of Markdown files, and Pegasus runs itself.",
      "description": "Prototype of a project cockpit: each project is a folder (roadmap, stack, issues met, notes), read and edited from a Next.js interface, with the latest GitHub commits of each project. Pegasus itself is tracked in Pegasus.",
      "architecture": "File system as source of truth · Markdown editing · Cached GitHub commits",
      "metrics": [
        {
          "value": "1",
          "label": "Markdown folder per project"
        }
      ]
    }
  },
})
