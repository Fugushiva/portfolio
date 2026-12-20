import { defineProject } from './types'

// Checked 2026-12-20. Showing Brain AI agreed with the co-founder (decision D3,
// reported by Jérôme). The Belgian company is not registered yet: the copy says
// "project", never "company I founded". Partner name not shown (it was also
// removed from the brainai.be footer).
// Vitrine: C:\_HUB\brainai-site — Next.js 16.5 static export, R3F + drei,
// 6 night chapters in src/lib/nuit.ts, 5 agents (AGENTS), no backend, no
// tracking cookie; brainai.be answers 200 (Vercel).
// Server: restore from scratch tested in 94 s on 2026-12-18 (vault brain-ai,
// journal-brain-ai). Host name and addresses deliberately left out.
export default defineProject({
  slug: 'brain-ai',
  tier: 'showcase',
  tags: ['agents', 'ai', 'automation', 'infra'],
  status: 'live',
  accent: '#818cf8',
  icon: '🌙',
  stack: ['Next.js 16', 'React Three Fiber', 'three.js', 'Static export', 'Vercel', 'n8n', 'Docker', 'Caddy', 'PostgreSQL'],
  gallery: { type: 'none' },
  links: { live: 'https://brainai.be' },
  copy: {
    fr: {
      title: 'Brain AI — des agents IA pour les PME',
      category: 'Projet d’entreprise · Site vitrine',
      year: '2026',
      client: 'Projet à deux associés · brainai.be',
      headline: 'Vous fermez, le bureau continue : une offre d’agents IA pour PME, et la vitrine qui la montre au lieu de la décrire.',
      description:
        "Brain AI installe dans les PME des agents qui répondent aux demandes, relancent les devis et rangent ce que l'équipe sait, avec un humain qui valide. Je conçois l'offre avec un associé et je construis la partie technique. La vitrine brainai.be tient en une page : en faisant défiler, on traverse une nuit au bureau, de 18 h 42 à 8 h, dans la scène 3D de la démo Brain Office. Les cinq agents travaillent pendant que le patron dort — relance d'un devis, visite proposée, facture en retard à valider — puis le matin montre ce qui l'attend. Site 100 % statique, sans backend ni cookie de suivi, lisible sans WebGL et respectueux du mouvement réduit. Derrière l'offre, un serveur de production installable par un seul script, sauvegardé chaque nuit et surveillé, dont la restauration complète a été testée.",
      architecture:
        'Next.js 16 en export statique · Scène React Three Fiber pilotée par le défilement · Sans WebGL : page complète · Mouvement réduit respecté · Serveur n8n installé par script · Sauvegarde nocturne + restauration testée',
      metrics: [
        { value: '6', label: 'moments de la nuit, de 18 h 42 à 8 h' },
        { value: '5', label: 'agents IA mis en scène' },
        { value: '0', label: 'cookie de suivi, site 100 % statique' },
        { value: '94 s', label: 'pour restaurer le serveur à partir de zéro (test)' },
      ],
    },
    en: {
      title: 'Brain AI — AI agents for small businesses',
      category: 'Business project · Showcase site',
      year: '2026',
      client: 'Two-partner project · brainai.be',
      headline: 'You close up, the office keeps going: an AI-agent offer for small businesses, and a site that shows it instead of describing it.',
      description:
        "Brain AI sets up agents in small businesses that answer requests, follow up on quotes and organise what the team knows, with a human signing off. I design the offer with a partner and build the technical side. The brainai.be site is a single page: scrolling takes you through one night at the office, from 6:42 pm to 8 am, inside the 3D scene of the Brain Office demo. The five agents work while the owner sleeps — a quote follow-up, a site visit proposed, an overdue invoice to approve — then the morning shows what is waiting. Fully static site, no backend and no tracking cookie, readable without WebGL and honouring reduced motion. Behind the offer, a production server installed by a single script, backed up nightly and monitored, with a full restore tested.",
      architecture:
        'Next.js 16 static export · Scroll-driven React Three Fiber scene · No WebGL: full page · Reduced motion honoured · n8n server installed by script · Nightly backup + tested restore',
      metrics: [
        { value: '6', label: 'moments of the night, 6:42 pm to 8 am' },
        { value: '5', label: 'AI agents on stage' },
        { value: '0', label: 'tracking cookies, fully static site' },
        { value: '94 s', label: 'to restore the server from scratch (test)' },
      ],
    },
  },
})
