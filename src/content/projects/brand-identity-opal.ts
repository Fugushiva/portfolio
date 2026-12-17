import { defineProject } from './types'

export default defineProject({
  slug: 'brand-identity-opal',
  tier: 'card',
  tags: ["ai", "agents"],
  status: 'shipped',
  accent: '#06b6d4',
  icon: '🧠',
  stack: ["Google Opal", "Nano Banana", "Multi-agent orchestration", "Structured outputs"],
  gallery: { type: 'none' },
  copy: {
    "fr": {
      "title": "AI Brand Identity Generator",
      "category": "Prompt Engineering",
      "year": "2025",
      "client": "Google Opal",
      "headline": "Brief → kit de marque complet. 14 agents IA spécialisés.",
      "description": "Générateur d'identité de marque complet orchestrant 14 agents IA spécialisés en topologie fan-out / fan-in. Prend un brief fondateur et produit un kit de lancement : planche identité visuelle, concepts logo, blueprint étiquette, photographie packaging, environnement retail, assets réseaux sociaux et prompt site web — tous cohérents, tous ancrés dans un unique nœud Visual Strategy upstream.",
      "architecture": "14 agents spécialisés · topologie fan-out/fan-in · contrats d'entrée scopés · prompting espace négatif",
      "metrics": [
        {
          "value": "14",
          "label": "agents IA spécialisés"
        },
        {
          "value": "7",
          "label": "branches de sortie parallèles"
        },
        {
          "value": "1",
          "label": "nœud stratégie upstream"
        },
        {
          "value": "0",
          "label": "contamination de contexte"
        }
      ]
    },
    "en": {
      "title": "AI Brand Identity Generator",
      "category": "Prompt Engineering",
      "year": "2025",
      "client": "Google Opal",
      "headline": "Brief in → complete brand kit out. 14 specialist AI agents.",
      "description": "End-to-end brand identity generator orchestrating 14 specialized AI agents across a fan-out / fan-in topology. Takes a founder brief and produces a complete launch kit: visual identity board, logo concepts, flat label blueprint, packaging photography, retail environment, social media assets, and a website prompt — all cohesive, grounded in one upstream Visual Strategy node.",
      "architecture": "14 specialist agents · fan-out/fan-in topology · scoped input contracts · negative-space prompting",
      "metrics": [
        {
          "value": "14",
          "label": "specialist AI agents"
        },
        {
          "value": "7",
          "label": "parallel output branches"
        },
        {
          "value": "1",
          "label": "upstream strategy node"
        },
        {
          "value": "0",
          "label": "context contamination"
        }
      ]
    }
  },
})
