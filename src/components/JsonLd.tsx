/**
 * JsonLd -- injects structured data (JSON-LD) into <head>.
 *
 * Schemas:
 *  - Person (identity branding, knowledge panel)
 *  - WebSite
 *  - FAQPage (People Also Ask rich results)
 *  - BreadcrumbList
 *
 * Title, links and languages come from the profile (src/content/profile.ts),
 * the same source as the /cv terminal, so they cannot drift apart.
 */

import { PROFILE } from '@/content/profile'

const BASE_URL = 'https://jeromedelodder.com'

interface JsonLdProps {
  locale: 'fr' | 'en'
}

export default function JsonLd({ locale }: JsonLdProps) {
  const isFr = locale === 'fr'

  /* ── Person ──────────────────────────────────────────────────── */
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: PROFILE.name,
    url: BASE_URL,
    image: {
      '@type': 'ImageObject',
      url: `${BASE_URL}/opengraph-image`,
      width: 1200,
      height: 630,
    },
    jobTitle: PROFILE.title,
    description: isFr
      ? 'Forward Deployed AI Engineer à Bruxelles : agents IA (Claude, MCP), automatisation n8n et applications Next.js, construits sur le terrain avec les équipes qui les utilisent.'
      : 'Forward Deployed AI Engineer in Brussels: AI agents (Claude, MCP), n8n automation and Next.js applications, built in the field with the teams who use them.',
    knowsAbout: [
      'AI Agents',
      'Model Context Protocol (MCP)',
      'Claude',
      'Retrieval-Augmented Generation (RAG)',
      'LLM Orchestration',
      'Prompt Engineering',
      'n8n Automation',
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'Supabase',
    ],
    knowsLanguage: PROFILE.languages.map((l) => ({ '@type': 'Language', name: l.name.en })),
    sameAs: [PROFILE.links.linkedin, PROFILE.links.github],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Brussels',
      addressCountry: 'BE',
    },
  }

  /* ── WebSite ─────────────────────────────────────────────────── */
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    url: BASE_URL,
    name: PROFILE.name,
    description: isFr
      ? `Portfolio de ${PROFILE.name} — ${PROFILE.title}`
      : `Portfolio of ${PROFILE.name} — ${PROFILE.title}`,
    inLanguage: isFr ? 'fr-BE' : 'en',
    author: { '@id': `${BASE_URL}/#person` },
    publisher: { '@id': `${BASE_URL}/#person` },
  }

  /* ── FAQ (FR) ────────────────────────────────────────────────── */
  const faqFr = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Que propose Jérôme Delodder ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Des agents IA en production (Claude, serveurs MCP) avec garde-fous et validation humaine, de l'automatisation n8n (leads, e-mails, veille, rapports), des applications web avec IA (Next.js, PostgreSQL), et le déploiement sur le terrain avec la formation des équipes.",
        },
      },
      {
        '@type': 'Question',
        name: 'Jérôme Delodder est-il disponible ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Oui : pour un poste à Bruxelles et pour des missions freelance, sur place en Belgique ou en remote.',
        },
      },
      {
        '@type': 'Question',
        name: "Qu'est-ce qu'un Forward Deployed AI Engineer ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Un ingénieur IA qui travaille au plus près des utilisateurs : il repère où le travail bloque, construit l'outil (agents, automatisations, application) et vérifie qu'il est vraiment utilisé. Exemple : un CRM de vente avec 7 agents Claude, utilisé chaque jour dans une agence de visas à Bangkok.",
        },
      },
      {
        '@type': 'Question',
        name: 'Comment contacter Jérôme Delodder ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Par le formulaire du portfolio, par e-mail, ou en tapant « contact » dans son CV interactif (jeromedelodder.com/fr/cv).',
        },
      },
    ],
  }

  /* ── FAQ (EN) ────────────────────────────────────────────────── */
  const faqEn = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What does Jérôme Delodder offer?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'AI agents in production (Claude, MCP servers) with guardrails and human approval, n8n automation (leads, emails, monitoring, reports), AI-powered web apps (Next.js, PostgreSQL), and field deployment with team training.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is Jérôme Delodder available?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes: for a job in Brussels and for freelance missions, on site in Belgium or remotely.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is a Forward Deployed AI Engineer?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'An AI engineer who works next to the users: finds where the work stalls, builds the tool (agents, automations, app) and checks it is actually used. Example: a sales CRM with 7 Claude agents, used every day in a visa agency in Bangkok.',
        },
      },
      {
        '@type': 'Question',
        name: 'How can I contact Jérôme Delodder?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Through the contact form on the portfolio, by email, or by typing "contact" in his interactive CV (jeromedelodder.com/en/cv).',
        },
      },
    ],
  }

  /* ── BreadcrumbList ──────────────────────────────────────────── */
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: isFr ? 'Accueil' : 'Home',
        item: `${BASE_URL}/${locale}`,
      },
    ],
  }

  const faq = isFr ? faqFr : faqEn

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  )
}
