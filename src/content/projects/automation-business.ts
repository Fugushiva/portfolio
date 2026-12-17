import { defineProject } from './types'

// Vault: projects/automation/automation-business (sub_store_lead v4 in production, qualification in test).
export default defineProject({
  slug: 'automation-business',
  tier: 'lab',
  tags: ["automation", "ai", "data"],
  status: 'in-progress',
  accent: '#f59e0b',
  icon: '📇',
  stack: ["n8n", "Supabase / PostgreSQL", "Hunter", "Gemini Flash-Lite", "Mistral", "Claude", "Tally"],
  gallery: { type: 'none' },
  copy: {
    "fr": {
      "title": "Qualification de leads pour PME",
      "category": "Automatisation · Données",
      "year": "2026",
      "client": "Projet personnel",
      "headline": "Un formulaire, un enrichissement, une note IA : chaque lead arrive trié.",
      "description": "Chaîne n8n + Supabase : réception des leads (formulaire signé), stockage sans doublon avec l'historique complet des événements, enrichissement de l'adresse e-mail, puis qualification par IA avec un score de 0 à 100. Routage des modèles selon la donnée : un modèle léger pour le volume, un modèle européen pour tout ce qui contient des données personnelles (RGPD), Claude pour le raisonnement fin. Consentement RGPD prévu dans le schéma dès le départ.",
      "architecture": "Webhook signé · Upsert Supabase sans doublon · Journal d’événements · Enrichissement · Score IA 0–100 · Routage RGPD des modèles",
      "metrics": [
        {
          "value": "v4",
          "label": "du workflow de stockage en production"
        },
        {
          "value": "8",
          "label": "types d'événements tracés par lead"
        }
      ]
    },
    "en": {
      "title": "Lead qualification for small businesses",
      "category": "Automation · Data",
      "year": "2026",
      "client": "Personal project",
      "headline": "A form, an enrichment, an AI score: every lead arrives sorted.",
      "description": "n8n + Supabase chain: lead intake (signed form), duplicate-free storage with the full event history, email enrichment, then AI qualification with a 0–100 score. Models are routed by data: a light model for volume, a European model for anything with personal data (GDPR), Claude for fine reasoning. GDPR consent designed into the schema from day one.",
      "architecture": "Signed webhook · Duplicate-free Supabase upsert · Event log · Enrichment · AI score 0–100 · GDPR model routing",
      "metrics": [
        {
          "value": "v4",
          "label": "of the storage workflow in production"
        },
        {
          "value": "8",
          "label": "event types traced per lead"
        }
      ]
    }
  },
})
