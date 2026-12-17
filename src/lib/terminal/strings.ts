// UI and output strings of the /cv terminal. French uses "vous" (roadmap v2,
// decision D8). Commands themselves stay in English, like any terminal.

import type { Locale, ProjectStatus, ProjectTag, ProjectTier } from '@/content/projects/types'

export interface Strings {
  welcome: string[]
  helpIntro: string
  groups: Record<'help' | 'profile' | 'projects' | 'contact' | 'agents', string>
  describe: Record<string, string>
  unknown: (cmd: string) => string
  didYouMean: (cmd: string) => string
  notFoundProject: (slug: string) => string
  notFoundExperience: (id: string) => string
  usage: (u: string) => string
  noHistory: string
  projectsIntro: (n: number) => string
  projectsFiltered: (tag: string, n: number) => string
  noProjectForTag: (tag: string) => string
  tiers: Record<ProjectTier, string>
  tags: Record<ProjectTag, string>
  status: Partial<Record<ProjectStatus, string>>
  labels: {
    status: string
    architecture: string
    metrics: string
    stack: string
    period: string
    location: string
    availability: string
    email: string
    site: string
    github: string
    linkedin: string
    present: string
    tags: string
  }
  openProjectHint: string
  experienceHint: string
  skillsHint: string
  contactIntro: string
  emailCopied: string
  pdfSoon: string
  agentSoon: string
  matchSoon: string
  langSwitched: string
  langUsage: string
  exiting: string
  sudo: string
  coffee: string
  rm: string
  noSuchFile: (f: string) => string
  noSuchDir: (d: string) => string
  stackIntro: string
  timelineIntro: string
  statsIntro: string
  servicesIntro: string
  servicesOutro: string
  randomIntro: string
  searchUsage: string
  searchNone: (q: string) => string
  searchFound: (n: number, q: string) => string
  manUsage: string
  manNone: (cmd: string) => string
  manLabels: { usage: string; aliases: string; examples: string }
  relatedProjects: string
  tutorial: {
    steps: { command: string; text: string }[]
    progress: (i: number, n: number) => string
    skip: string
    next: string
    done: string
    pressEnter: string
  }
  ui: {
    inputLabel: string
    suggestions: string
    backToSite: string
    tutorialButton: string
  }
  panel: {
    title: string
    filter: string
    noMatch: string
    hide: string
    show: string
    open: string
    close: string
    soon: string
    agentsTagHint: string
    sections: Record<'start' | 'career' | 'projects' | 'contact' | 'agents' | 'nav', string>
  }
  boot: (projects: number, experiences: number) => string[]
  skipHint: string
}

const fr: Strings = {
  welcome: [
    'Jérôme Delodder — Développeur IA appliquée — agents & automatisation',
    'Bienvenue dans mon CV interactif. Tapez une commande, ou cliquez sur une suggestion.',
    'Commencez par « help » pour voir toutes les commandes, ou « tuto » pour une visite guidée.',
  ],
  helpIntro: 'Commandes disponibles (cliquez pour exécuter) :',
  groups: {
    help: 'Aide et navigation',
    profile: 'Profil',
    projects: 'Projets',
    contact: 'Contact',
    agents: 'Agents IA',
  },
  describe: {
    help: 'cette aide',
    tuto: 'visite guidée en 4 étapes',
    clear: "vider l'écran (Ctrl+L)",
    history: 'commandes déjà tapées',
    lang: 'changer de langue : lang fr | lang en',
    exit: 'retour au site',
    whoami: 'qui je suis, en une carte',
    about: 'présentation',
    experience: 'parcours ; experience <id> pour le détail',
    education: 'formations',
    skills: 'compétences ; skills --ai, --dev, --automation, --infra',
    languages: 'langues parlées',
    neofetch: "carte d'identité façon Linux",
    projects: 'tous les projets ; projects --tag agents',
    project: "fiche d'un projet : project <nom>",
    ls: 'lister le dossier courant',
    cd: 'changer de dossier : cd projects',
    cat: 'afficher un fichier : cat about.txt',
    stack: 'technologies et projets où elles servent',
    contact: 'me contacter',
    email: "copier l'adresse e-mail",
    pdf: 'télécharger le CV en PDF',
    hire: 'ouvrir le formulaire de contact',
    timeline: 'parcours sur une ligne du temps',
    stats: 'les chiffres clés, avec leur preuve',
    services: 'ce que je peux faire pour vous',
    search: 'chercher un mot partout : search agents',
    tree: 'arborescence des fichiers du CV',
    random: 'un projet au hasard',
    man: "manuel d'une commande : man project",
    ask: "poser une question à mon agent (bientôt)",
    match: "comparer une offre d'emploi à mon profil (bientôt)",
  },
  unknown: (cmd) => `Commande inconnue : « ${cmd} ». Tapez « help » pour la liste.`,
  didYouMean: (cmd) => `Vouliez-vous dire « ${cmd} » ?`,
  notFoundProject: (slug) => `Aucun projet nommé « ${slug} ». Tapez « projects » pour la liste.`,
  notFoundExperience: (id) => `Aucune expérience « ${id} ». Tapez « experience » pour la liste.`,
  usage: (u) => `Usage : ${u}`,
  noHistory: 'Aucune commande pour le moment.',
  projectsIntro: (n) => `${n} projets. Cliquez sur un nom, ou tapez « project <nom> ».`,
  projectsFiltered: (tag, n) => `${n} projet(s) avec l'étiquette « ${tag} » :`,
  noProjectForTag: (tag) => `Aucun projet avec l'étiquette « ${tag} ».`,
  tiers: { showcase: 'Études de cas', card: 'Projets', lab: 'Atelier' },
  tags: {
    agents: 'agents',
    ai: 'IA',
    automation: 'automatisation',
    fullstack: 'full-stack',
    infra: 'infra',
    data: 'données',
    content: 'contenu',
  },
  status: { live: 'en production', shipped: 'livré', 'in-progress': 'en cours', paused: 'en pause' },
  labels: {
    status: 'Statut',
    architecture: 'Architecture',
    metrics: 'Chiffres',
    stack: 'Stack',
    period: 'Période',
    location: 'Lieu',
    availability: 'Disponibilité',
    email: 'E-mail',
    site: 'Site',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    present: "aujourd'hui",
    tags: 'Étiquettes',
  },
  openProjectHint: 'Astuce : « projects » pour revenir à la liste.',
  experienceHint: 'Tapez « experience <id> » pour le détail :',
  skillsHint: 'Filtrer : skills --ai, --patterns, --dev, --automation, --infra, --field',
  contactIntro: 'Le plus simple : un e-mail, ou le formulaire du site.',
  emailCopied: 'Adresse e-mail copiée dans le presse-papiers.',
  pdfSoon: "Le CV en PDF arrive bientôt. En attendant, « contact » ou « hire ».",
  agentSoon: "Mon agent n'est pas encore branché : il arrive dans une prochaine version. En attendant : « projects », « experience » ou « contact ».",
  matchSoon: "Bientôt : collez une offre d'emploi et l'agent dira ce qui correspond et ce qui manque. En attendant : « skills » et « projects --tag agents ».",
  langSwitched: 'Langue : français.',
  langUsage: 'Usage : lang fr | lang en',
  exiting: 'Retour au site…',
  sudo: "Bien essayé. Pas besoin de sudo pour m'embaucher : tapez « hire ».",
  coffee: '☕ Le café est prêt. Moi aussi : tapez « contact ».',
  rm: 'Refusé. Ce CV a des sauvegardes testées.',
  noSuchFile: (f) => `cat : ${f} : fichier introuvable. Tapez « ls ».`,
  noSuchDir: (d) => `cd : ${d} : dossier introuvable.`,
  stackIntro: 'Technologies, avec les projets où elles servent :',
  timelineIntro: 'Parcours, du plus récent au plus ancien (cliquez pour le détail) :',
  statsIntro: 'Chiffres clés — cliquez pour voir la preuve :',
  servicesIntro: 'Ce que je peux faire pour vous, en emploi à Bruxelles ou en mission freelance :',
  servicesOutro: 'Un projet en tête ? Tapez « contact » ou « hire ».',
  randomIntro: 'Projet tiré au hasard :',
  searchUsage: 'Usage : search <mot>. Exemples : search agents, search n8n, search visa',
  searchNone: (q) => `Rien trouvé pour « ${q} ». Essayez « skills » ou « projects ».`,
  searchFound: (n, q) => `${n} résultat(s) pour « ${q} » :`,
  manUsage: 'Usage : man <commande>. Exemple : man project',
  manNone: (cmd) => `Pas de manuel pour « ${cmd} ». Tapez « help ».`,
  manLabels: { usage: 'Usage', aliases: 'Alias', examples: 'Exemples' },
  relatedProjects: 'Projets liés',
  tutorial: {
    steps: [
      { command: 'whoami', text: 'Commencez par faire connaissance.' },
      { command: 'projects', text: "Voici ce que j'ai construit." },
      { command: 'project salesmind-outreach', text: 'Ouvrez un projet. Vous pouvez aussi cliquer sur un nom.' },
      { command: 'contact', text: 'Et si ça vous parle, écrivez-moi.' },
    ],
    progress: (i, n) => `Visite guidée ${i}/${n}`,
    skip: 'Passer',
    next: 'Exécuter',
    done: 'Visite terminée. La suite est libre : tapez « help » à tout moment.',
    pressEnter: 'Appuyez sur Entrée ou cliquez sur « Exécuter ».',
  },
  ui: {
    inputLabel: 'Commande du terminal',
    suggestions: 'Suggestions de commandes',
    backToSite: 'Retour au site',
    tutorialButton: 'Visite guidée',
  },
  panel: {
    title: 'Commandes',
    filter: 'Filtrer les commandes…',
    noMatch: 'Aucune commande ne correspond.',
    hide: 'Masquer le panneau',
    show: 'Afficher les commandes',
    open: 'Commandes',
    close: 'Fermer',
    soon: 'bientôt',
    agentsTagHint: 'projets avec agents IA',
    sections: {
      start: 'Pour commencer',
      career: 'Parcours',
      projects: 'Projets',
      contact: 'Contact',
      agents: 'Agents IA — bientôt',
      nav: 'Terminal',
    },
  },
  boot: (projects, experiences) => [
    'cv-os 2.0 — démarrage…',
    `profil chargé · ${experiences} expériences`,
    `${projects} projets indexés`,
    'prêt.',
  ],
  skipHint: 'Appuyez sur une touche pour tout afficher.',
}

const en: Strings = {
  welcome: [
    'Jérôme Delodder — Applied AI Developer — agents & automation',
    'Welcome to my interactive CV. Type a command, or click a suggestion.',
    'Start with "help" to see every command, or "tuto" for a guided tour.',
  ],
  helpIntro: 'Available commands (click to run):',
  groups: {
    help: 'Help & navigation',
    profile: 'Profile',
    projects: 'Projects',
    contact: 'Contact',
    agents: 'AI agents',
  },
  describe: {
    help: 'this help',
    tuto: '4-step guided tour',
    clear: 'clear the screen (Ctrl+L)',
    history: 'commands typed so far',
    lang: 'switch language: lang fr | lang en',
    exit: 'back to the site',
    whoami: 'who I am, in one card',
    about: 'introduction',
    experience: 'career; experience <id> for details',
    education: 'education',
    skills: 'skills; skills --ai, --dev, --automation, --infra',
    languages: 'spoken languages',
    neofetch: 'Linux-style identity card',
    projects: 'all projects; projects --tag agents',
    project: 'one project: project <name>',
    ls: 'list the current folder',
    cd: 'change folder: cd projects',
    cat: 'print a file: cat about.txt',
    stack: 'technologies and where they are used',
    contact: 'get in touch',
    email: 'copy the email address',
    pdf: 'download the CV as PDF',
    hire: 'open the contact form',
    timeline: 'career on a timeline',
    stats: 'key figures, with their proof',
    services: 'what I can do for you',
    search: 'search a word everywhere: search agents',
    tree: 'file tree of the CV',
    random: 'a random project',
    man: 'manual of a command: man project',
    ask: 'ask my agent a question (soon)',
    match: 'compare a job offer with my profile (soon)',
  },
  unknown: (cmd) => `Unknown command: "${cmd}". Type "help" for the list.`,
  didYouMean: (cmd) => `Did you mean "${cmd}"?`,
  notFoundProject: (slug) => `No project named "${slug}". Type "projects" for the list.`,
  notFoundExperience: (id) => `No experience "${id}". Type "experience" for the list.`,
  usage: (u) => `Usage: ${u}`,
  noHistory: 'No commands yet.',
  projectsIntro: (n) => `${n} projects. Click a name, or type "project <name>".`,
  projectsFiltered: (tag, n) => `${n} project(s) tagged "${tag}":`,
  noProjectForTag: (tag) => `No project tagged "${tag}".`,
  tiers: { showcase: 'Case studies', card: 'Projects', lab: 'Lab' },
  tags: {
    agents: 'agents',
    ai: 'AI',
    automation: 'automation',
    fullstack: 'full-stack',
    infra: 'infra',
    data: 'data',
    content: 'content',
  },
  status: { live: 'in production', shipped: 'shipped', 'in-progress': 'in progress', paused: 'paused' },
  labels: {
    status: 'Status',
    architecture: 'Architecture',
    metrics: 'Numbers',
    stack: 'Stack',
    period: 'Period',
    location: 'Location',
    availability: 'Availability',
    email: 'Email',
    site: 'Website',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    present: 'present',
    tags: 'Tags',
  },
  openProjectHint: 'Tip: "projects" to go back to the list.',
  experienceHint: 'Type "experience <id>" for details:',
  skillsHint: 'Filter: skills --ai, --patterns, --dev, --automation, --infra, --field',
  contactIntro: 'Easiest: an email, or the form on the site.',
  emailCopied: 'Email address copied to the clipboard.',
  pdfSoon: 'The PDF CV is coming soon. Meanwhile: "contact" or "hire".',
  agentSoon: 'My agent is not plugged in yet: it comes in a next version. Meanwhile: "projects", "experience" or "contact".',
  matchSoon: 'Soon: paste a job offer and the agent will say what fits and what is missing. Meanwhile: "skills" and "projects --tag agents".',
  langSwitched: 'Language: English.',
  langUsage: 'Usage: lang fr | lang en',
  exiting: 'Back to the site…',
  sudo: 'Nice try. No sudo needed to hire me: type "hire".',
  coffee: '☕ Coffee is ready. So am I: type "contact".',
  rm: 'Denied. This CV has tested backups.',
  noSuchFile: (f) => `cat: ${f}: no such file. Type "ls".`,
  noSuchDir: (d) => `cd: ${d}: no such folder.`,
  stackIntro: 'Technologies, with the projects where they are used:',
  timelineIntro: 'Career, most recent first (click for details):',
  statsIntro: 'Key figures — click to see the proof:',
  servicesIntro: 'What I can do for you, as an employee in Brussels or on a freelance mission:',
  servicesOutro: 'Something in mind? Type "contact" or "hire".',
  randomIntro: 'Random project:',
  searchUsage: 'Usage: search <word>. Examples: search agents, search n8n, search visa',
  searchNone: (q) => `Nothing found for "${q}". Try "skills" or "projects".`,
  searchFound: (n, q) => `${n} result(s) for "${q}":`,
  manUsage: 'Usage: man <command>. Example: man project',
  manNone: (cmd) => `No manual for "${cmd}". Type "help".`,
  manLabels: { usage: 'Usage', aliases: 'Aliases', examples: 'Examples' },
  relatedProjects: 'Related projects',
  tutorial: {
    steps: [
      { command: 'whoami', text: 'Start by getting to know me.' },
      { command: 'projects', text: "Here's what I've built." },
      { command: 'project salesmind-outreach', text: 'Open a project. You can also click a name.' },
      { command: 'contact', text: 'And if it speaks to you, write to me.' },
    ],
    progress: (i, n) => `Guided tour ${i}/${n}`,
    skip: 'Skip',
    next: 'Run',
    done: 'Tour finished. Explore freely: type "help" at any time.',
    pressEnter: 'Press Enter or click "Run".',
  },
  ui: {
    inputLabel: 'Terminal command',
    suggestions: 'Command suggestions',
    backToSite: 'Back to site',
    tutorialButton: 'Guided tour',
  },
  panel: {
    title: 'Commands',
    filter: 'Filter commands…',
    noMatch: 'No command matches.',
    hide: 'Hide panel',
    show: 'Show commands',
    open: 'Commands',
    close: 'Close',
    soon: 'soon',
    agentsTagHint: 'projects with AI agents',
    sections: {
      start: 'Getting started',
      career: 'Career',
      projects: 'Projects',
      contact: 'Contact',
      agents: 'AI agents — soon',
      nav: 'Terminal',
    },
  },
  boot: (projects, experiences) => [
    'cv-os 2.0 — booting…',
    `profile loaded · ${experiences} experiences`,
    `${projects} projects indexed`,
    'ready.',
  ],
  skipHint: 'Press any key to show everything.',
}

export const STRINGS: Record<Locale, Strings> = { fr, en }
