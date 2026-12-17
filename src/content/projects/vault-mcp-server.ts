import { defineProject } from './types'

// Vault: projects/automation/obsidian-vps-migration (11 of 14 phases).
export default defineProject({
  slug: 'vault-mcp-server',
  tier: 'lab',
  tags: ["infra", "ai"],
  status: 'in-progress',
  accent: '#7c3aed',
  icon: '🧠',
  stack: ["Syncthing", "MCP server", "VPS", "Docker", "restic", "Backblaze B2", "Git", "Obsidian"],
  gallery: { type: 'none' },
  copy: {
    "fr": {
      "title": "Second cerveau auto-hébergé + serveur MCP",
      "category": "Infra · IA",
      "year": "2026",
      "client": "Projet personnel",
      "headline": "Mon vault Obsidian synchronisé sur un serveur, et lisible par Claude depuis le téléphone.",
      "description": "Le vault (plusieurs milliers de notes) a quitté Google Drive pour une synchronisation Syncthing auto-hébergée en étoile autour d'un VPS. Un serveur MCP expose le vault à Claude, y compris sur mobile, sans coût d'API. Le même serveur sert de socle aux automatisations n8n, qui écrivent directement dans le vault. Sauvegardes en quatre couches : versions, restic chiffré vers le cloud, Git, copie distante.",
      "architecture": "Syncthing en étoile · Serveur MCP pour Claude · n8n écrit dans le vault · 4 couches de sauvegarde",
      "metrics": [
        {
          "value": "11/14",
          "label": "phases de la migration terminées"
        },
        {
          "value": "4",
          "label": "couches de sauvegarde"
        }
      ]
    },
    "en": {
      "title": "Self-hosted second brain + MCP server",
      "category": "Infra · AI",
      "year": "2026",
      "client": "Personal project",
      "headline": "My Obsidian vault synced on a server, and readable by Claude from my phone.",
      "description": "The vault (several thousand notes) moved off Google Drive to self-hosted Syncthing in a hub-and-spoke setup around a VPS. An MCP server exposes the vault to Claude, mobile included, at no API cost. The same server backs the n8n automations, which write straight into the vault. Four backup layers: versions, encrypted restic to the cloud, Git, remote copy.",
      "architecture": "Hub-and-spoke Syncthing · MCP server for Claude · n8n writes into the vault · 4 backup layers",
      "metrics": [
        {
          "value": "11/14",
          "label": "migration phases done"
        },
        {
          "value": "4",
          "label": "backup layers"
        }
      ]
    }
  },
})
