import { defineProject } from './types'

export default defineProject({
  slug: 'veille-huggingface',
  tier: 'card',
  tags: ["automation", "ai"],
  // Groq retired llama-3.3-70b-versatile on 2026-08-16: check the n8n executions before showing it as live.
  status: 'needs-check',
  accent: '#FFD21E',
  icon: '🤗',
  stack: ["n8n", "PostgreSQL", "Supabase", "Groq (Llama 3.3 70B)", "HuggingFace API", "Telegram Bot API", "Syncthing"],
  gallery: { type: 'none' },
  copy: {
    "fr": {
      "title": "Veille HuggingFace automatisée",
      "category": "AI Automation / Veille",
      "year": "2026",
      "client": "Projet personnel",
      "headline": "Toute l'actu IA de HuggingFace, résumée en français, livrée chaque matin — zéro lecture manuelle.",
      "description": "Rester à jour sur l'IA est un travail à temps plein. Ce système surveille en continu 4 surfaces de HuggingFace — Daily Papers, Blog officiel, Trending Models et Trending Spaces. Chaque source est récupérée, filtrée et triée pour écarter le bruit (seuils d'upvotes et de likes), puis résumée et traduite en français par LLM. Le résultat atterrit en notes Markdown cherchables dans un second cerveau Obsidian, et un digest unique est envoyé chaque matin sur Telegram. Architecture en 4 sous-workflows autonomes (isolation des pannes), avec déduplication Postgres pour ne jamais traiter deux fois le même contenu, retries et garde-fous calibrés en production.",
      "architecture": "4 sous-workflows autonomes · crons décalés · filtre/tri top-N avant LLM · dédup insert-first Postgres · résumé + traduction FR · notes vault · digest Telegram · error handler centralisé",
      "metrics": [
        {
          "value": "4",
          "label": "surfaces HF surveillées"
        },
        {
          "value": "1×/j",
          "label": "digest livré sur Telegram"
        },
        {
          "value": "100%",
          "label": "résumés traduits en FR"
        },
        {
          "value": "13",
          "label": "erreurs de prod résolues"
        }
      ]
    },
    "en": {
      "title": "Automated HuggingFace Intelligence Feed",
      "category": "AI Automation / Monitoring",
      "year": "2026",
      "client": "Personal project",
      "headline": "All the AI news from HuggingFace, summarized in French, delivered every morning — zero manual reading.",
      "description": "Staying current on AI is a full-time job. This system continuously monitors 4 HuggingFace surfaces — Daily Papers, the official Blog, Trending Models and Trending Spaces. Each source is fetched, filtered and ranked to cut the noise (upvote and like thresholds), then summarized and translated to French by an LLM. The output lands as searchable Markdown notes in an Obsidian second brain, with a single digest pushed to Telegram each morning. Built as 4 autonomous sub-workflows (failure isolation), with Postgres deduplication so nothing is ever processed twice, plus production-calibrated retries and guardrails.",
      "architecture": "4 autonomous sub-workflows · staggered crons · top-N filter/sort before LLM · insert-first Postgres dedup · FR summary + translation · vault notes · Telegram digest · centralized error handler",
      "metrics": [
        {
          "value": "4",
          "label": "HuggingFace surfaces monitored"
        },
        {
          "value": "1×/day",
          "label": "digest pushed to Telegram"
        },
        {
          "value": "100%",
          "label": "summaries translated to FR"
        },
        {
          "value": "13",
          "label": "production errors resolved"
        }
      ]
    }
  },
})
