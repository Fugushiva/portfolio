import { defineProject } from './types'

// Vault: projects/automation/linkedin-auto-poster (first real post 2026-05-31). Engagement numbers are small: not shown.
export default defineProject({
  slug: 'linkedin-auto-poster',
  tier: 'lab',
  tags: ["automation"],
  status: 'needs-check',
  accent: '#0a66c2',
  icon: '📣',
  stack: ["n8n", "LinkedIn API (OAuth2)", "SSH", "Obsidian", "Telegram"],
  gallery: { type: 'none' },
  copy: {
    "fr": {
      "title": "LinkedIn Auto-Poster — le vault comme CMS",
      "category": "Automatisation",
      "year": "2026",
      "client": "Projet personnel",
      "headline": "Une file de fichiers Markdown dans Obsidian, publiée seule sur LinkedIn.",
      "description": "Les posts sont écrits dans Obsidian avec un statut « en file ». Trois matins par semaine, un workflow n8n lit le prochain fichier sur le serveur, publie le texte et l'image via l'API LinkedIn, range le fichier dans « publiés » et prévient sur Telegram — y compris quand la file est vide.",
      "architecture": "Cron mar/mer/jeu · Lecture SSH de la file · API LinkedIn (texte + image) · Archivage · Alerte Telegram",
      "metrics": [
        {
          "value": "3",
          "label": "publications automatiques par semaine"
        },
        {
          "value": "0 €",
          "label": "d'API de génération (posts écrits en amont)"
        }
      ]
    },
    "en": {
      "title": "LinkedIn Auto-Poster — the vault as a CMS",
      "category": "Automation",
      "year": "2026",
      "client": "Personal project",
      "headline": "A queue of Markdown files in Obsidian, published to LinkedIn on its own.",
      "description": "Posts are written in Obsidian with a \"queued\" status. Three mornings a week, an n8n workflow reads the next file on the server, publishes text and image through the LinkedIn API, moves the file to \"posted\" and notifies Telegram — including when the queue is empty.",
      "architecture": "Tue/Wed/Thu cron · SSH queue read · LinkedIn API (text + image) · Archiving · Telegram alert",
      "metrics": [
        {
          "value": "3",
          "label": "automatic posts a week"
        },
        {
          "value": "€0",
          "label": "generation API cost (posts written upfront)"
        }
      ]
    }
  },
})
