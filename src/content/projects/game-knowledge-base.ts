import { defineProject } from './types'

// Vault: projects/jeux-video/guild-wars (399 notes counted 2026-12-17, 9 entity templates).
export default defineProject({
  slug: 'game-knowledge-base',
  tier: 'lab',
  tags: ["data"],
  status: 'in-progress',
  accent: '#c084fc',
  icon: '🗺️',
  stack: ["Obsidian", "Markdown", "Templates", "Wikilinks", "Claude"],
  gallery: { type: 'none' },
  copy: {
    "fr": {
      "title": "Base de connaissances d'un jeu — modélisation de données",
      "category": "Données · Knowledge engineering",
      "year": "2026",
      "client": "Projet personnel",
      "headline": "Un univers de jeu entier modélisé en entités liées : personnages, quêtes, zones, arcs.",
      "description": "Exercice de modélisation sur un sujet que je connais par cœur : chaque type d'entité (personnage, quête, zone, nation, arc…) a son modèle, ses champs et ses liens. Les règles de preuve sont strictes : une source de jeu tranche, une hypothèse reste marquée comme telle, chaque correction est propagée à toutes les fiches touchées. Bon terrain d'entraînement pour structurer la connaissance d'une entreprise.",
      "architecture": "Modèles par type d'entité · Liens bidirectionnels · Règles de preuve · Propagation des corrections",
      "metrics": [
        {
          "value": "399",
          "label": "notes liées"
        },
        {
          "value": "9",
          "label": "modèles d'entités"
        }
      ]
    },
    "en": {
      "title": "A game knowledge base — data modelling",
      "category": "Data · Knowledge engineering",
      "year": "2026",
      "client": "Personal project",
      "headline": "A whole game universe modelled as linked entities: characters, quests, zones, arcs.",
      "description": "A modelling exercise on a subject I know by heart: each entity type (character, quest, zone, nation, arc…) has its template, fields and links. Strict evidence rules: a game source decides, a hypothesis stays labelled as such, every correction is propagated to every affected record. Good practice ground for structuring a company’s knowledge.",
      "architecture": "Templates per entity type · Two-way links · Evidence rules · Correction propagation",
      "metrics": [
        {
          "value": "399",
          "label": "linked notes"
        },
        {
          "value": "9",
          "label": "entity templates"
        }
      ]
    }
  },
})
