import { defineProject } from './types'

export default defineProject({
  slug: 'jobnomad',
  tier: 'card',
  tags: ["fullstack", "ai"],
  // Is jobnomad.app still online? (roadmap v2, decision D6)
  status: 'needs-check',
  accent: '#10b981',
  icon: '🌏',
  stack: ["Next.js 16.2", "React 19", "Tailwind v4", "shadcn/ui", "Supabase", "pgvector", "Gemini 2.5 Flash-Lite", "OpenAI Embeddings", "Stripe", "Vercel"],
  gallery: { type: 'none' },
  copy: {
    "fr": {
      "title": "JobNomad",
      "category": "SaaS / Job Board",
      "year": "2026",
      "client": "Projet personnel · jobnomad.app",
      "headline": "Le job board qui détecte les pièges timezone avant que tu postules.",
      "description": "80 % des offres « remote » cachent dans leur texte des contraintes timezone ou refusent les contractors étrangers — hors métadonnées. JobNomad résout ça avec Gemini 2.5 Flash-Lite : chaque offre est analysée à l'ingestion, résultats stockés en DB. Le feed = SQL pur, < 200ms, zéro LLM au clic. MVP Phase 1 : auth magic-link (PKCE), onboarding 4 étapes avec reprise, feed filtrable pagination URL-persistée, bookmarks, tracking postulation, 3 sources (RemoteOK, WWR, Himalayas), dedup SHA-256, cron cleanup hebdo.",
      "architecture": "Extraction IA à l'ingestion · Feed SQL < 200ms · Dedup SHA-256 · Auth PKCE magic-link · pgvector · Cron cleanup",
      "metrics": [
        {
          "value": "< 200ms",
          "label": "latence feed — SQL pur"
        },
        {
          "value": "3",
          "label": "sources d'offres ingérées"
        },
        {
          "value": "0",
          "label": "LLM au moment du clic"
        },
        {
          "value": "100%",
          "label": "contraintes remote vérifiées"
        }
      ]
    },
    "en": {
      "title": "JobNomad",
      "category": "SaaS / Job Board",
      "year": "2026",
      "client": "Personal project · jobnomad.app",
      "headline": "The job board that catches timezone traps before you apply.",
      "description": "80% of 'remote' jobs hide timezone constraints or foreign contractor blocks in their free text — not in metadata. JobNomad solves this with Gemini 2.5 Flash-Lite AI extraction at ingestion: every job is analyzed once, results stored in Supabase. The feed is pure SQL — sub-200ms, zero LLM at query time. Phase 1 MVP: magic-link auth (PKCE), 4-step onboarding with resume, filterable feed with URL-persisted pagination, bookmarks, application tracking, 3 ingestion sources (RemoteOK, WWR, Himalayas), SHA-256 dedup, and weekly cron cleanup keeping DB under Supabase free tier.",
      "architecture": "AI extraction at ingestion · SQL feed < 200ms · SHA-256 dedup · PKCE magic-link · pgvector · cron cleanup",
      "metrics": [
        {
          "value": "< 200ms",
          "label": "feed latency — pure SQL"
        },
        {
          "value": "3",
          "label": "job sources ingested"
        },
        {
          "value": "0",
          "label": "LLM calls at query time"
        },
        {
          "value": "100%",
          "label": "remote constraints checked"
        }
      ]
    }
  },
})
