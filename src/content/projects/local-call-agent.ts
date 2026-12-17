import { defineProject } from './types'

// Repos C:\_HUB\transcription-appels (1,524 lines of Python, 3 modes) and
// C:\_HUB\appels-brain (local page + headless Claude Code). Prototype, used
// around the Visa Center work; no client data in the description.
export default defineProject({
  slug: 'local-call-agent',
  tier: 'card',
  tags: ['agents', 'ai'],
  status: 'in-progress',
  accent: '#22d3ee',
  icon: '🎧',
  stack: ['Python 3.12', 'faster-whisper', 'CUDA', 'soundcard / sounddevice', 'Claude Code (headless)', 'Obsidian'],
  gallery: { type: 'none' },
  copy: {
    fr: {
      title: "Agent d'appel local — transcrire et ranger sans rien envoyer",
      category: 'Agents IA · Vie privée',
      year: '2026',
      client: 'Projet personnel',
      headline: "L'appel est transcrit sur ma machine, puis un agent rédige la note — l'audio ne quitte jamais le PC.",
      description:
        "Pour des appels clients où la confidentialité compte, tout reste en local. La voix du client est captée en sortie audio et la mienne au micro, sur deux pistes séparées puis réunies, et transcrites par faster-whisper sur la carte graphique — trois modes : appel, message vocal reçu, dictée. À la fin de l'appel, une petite page locale lance Claude Code sans interface dans mon vault avec une consigne stricte : il écrit la note d'appel, signale les mots douteux à vérifier, et n'invente rien.",
      architecture: 'Capture deux pistes (client + micro) · faster-whisper local · 3 modes · Page locale de pilotage · Claude Code headless · Note rangée dans le vault',
      metrics: [
        { value: '100 %', label: 'de la transcription faite en local' },
        { value: '2', label: 'pistes audio séparées' },
        { value: '3', label: 'modes : appel, vocal, dictée' },
        { value: '1', label: 'note rédigée par un agent après chaque appel' },
      ],
    },
    en: {
      title: 'Local call agent — transcribe and file without sending anything',
      category: 'AI agents · Privacy',
      year: '2026',
      client: 'Personal project',
      headline: 'The call is transcribed on my machine, then an agent writes the note — the audio never leaves the PC.',
      description:
        "For client calls where privacy matters, everything stays local. The client's voice is captured from the audio output and mine from the microphone, on two separate channels then merged, and transcribed by faster-whisper on the GPU — three modes: call, received voice message, dictation. When the call ends, a small local page starts Claude Code headless in my vault with a strict brief: write the call note, flag doubtful words to check, invent nothing.",
      architecture: 'Two-channel capture (client + mic) · Local faster-whisper · 3 modes · Local control page · Headless Claude Code · Note filed in the vault',
      metrics: [
        { value: '100%', label: 'of transcription done locally' },
        { value: '2', label: 'separate audio channels' },
        { value: '3', label: 'modes: call, voice note, dictation' },
        { value: '1', label: 'note written by an agent after each call' },
      ],
    },
  },
})
