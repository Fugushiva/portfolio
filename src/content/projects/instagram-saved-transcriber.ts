import { defineProject } from './types'

// Vault: projects/automation/instagram-saved-transcriber. 31 nodes (MOC),
// 27/30 reels on the first production batch (notes/11-retex-build-day-3).
// Current health not re-checked since July 2026 → needs-check (not displayed).
export default defineProject({
  slug: 'instagram-saved-transcriber',
  tier: 'card',
  tags: ['automation', 'ai', 'data'],
  status: 'needs-check',
  accent: '#e1306c',
  icon: '🎞️',
  stack: ['n8n', 'Instaloader', 'ffmpeg', 'Groq Whisper large-v3', 'Gemini Flash-Lite (multimodal)', 'PostgreSQL', 'Obsidian'],
  gallery: { type: 'none' },
  copy: {
    fr: {
      title: 'Instagram Saved Transcriber',
      category: 'Automatisation IA · Base de connaissances',
      year: '2026',
      client: 'Projet personnel',
      headline: 'Chaque Reel sauvegardé devient une note lue, résumée et rangée dans mon second cerveau.',
      description:
        "On sauvegarde des dizaines de Reels « à revoir plus tard » et on ne les revoit jamais. Chaque nuit, un workflow n8n récupère les nouveaux Reels sauvegardés, extrait et compresse l'audio (ffmpeg), le transcrit avec Whisper, puis fait analyser vidéo et texte par un modèle multimodal : idée principale, points clés, ce qu'il faut en retenir. Chaque Reel devient une note Markdown dans le vault Obsidian. Une table Postgres évite de traiter deux fois le même Reel, un analyseur tolérant encaisse les réponses mal formées du modèle, et un workflow d'erreur dédié alerte sans bloquer le lot. D'abord écrit en Python sous systemd, puis migré entièrement dans n8n.",
      architecture: 'Cron nocturne · Instaloader · ffmpeg · Groq Whisper · Gemini multimodal · Dédoublonnage Postgres · Note Obsidian · Workflow d’erreur',
      metrics: [
        { value: '31', label: 'nœuds dans le workflow n8n' },
        { value: '27/30', label: 'Reels traités au premier lot en production' },
        { value: '2', label: 'modèles IA : transcription + analyse vidéo' },
        { value: '1', label: 'note Obsidian par Reel, sans rien faire' },
      ],
    },
    en: {
      title: 'Instagram Saved Transcriber',
      category: 'AI automation · Knowledge base',
      year: '2026',
      client: 'Personal project',
      headline: 'Every saved Reel becomes a note — watched, summarised and filed in my second brain.',
      description:
        'We save dozens of Reels "to watch later" and never do. Every night an n8n workflow fetches the newly saved Reels, extracts and compresses the audio (ffmpeg), transcribes it with Whisper, then has a multimodal model analyse video and text: main idea, key points, what to keep. Each Reel becomes a Markdown note in the Obsidian vault. A Postgres table prevents processing the same Reel twice, a tolerant parser absorbs malformed model answers, and a dedicated error workflow alerts without blocking the batch. First written in Python under systemd, then moved entirely into n8n.',
      architecture: 'Nightly cron · Instaloader · ffmpeg · Groq Whisper · Gemini multimodal · Postgres dedup · Obsidian note · Error workflow',
      metrics: [
        { value: '31', label: 'nodes in the n8n workflow' },
        { value: '27/30', label: 'Reels processed on the first production batch' },
        { value: '2', label: 'AI models: transcription + video analysis' },
        { value: '1', label: 'Obsidian note per Reel, hands-free' },
      ],
    },
  },
})
