import type { ContentPiece } from '@/components/ContentGrid'
import { defineProject } from './types'

const PIECES: ContentPiece[] = [
  { src: '/projects/content-engine/img/Sales-Funnel-Overview-(1).png', alt: 'Sales funnel overview', platform: 'Sales', format: 'Funnel Overview', theme: 'light', span: 'wide' },
  { src: '/projects/content-engine/img/LI-C1-S1-Hook-Light.png', alt: 'LinkedIn carousel hook light', platform: 'LinkedIn', format: 'Carousel Hook', theme: 'light' },
  { src: '/projects/content-engine/img/L1.1-Hook-(Dark).png', alt: 'LinkedIn hook dark', platform: 'LinkedIn', format: 'Hook Post', theme: 'dark' },
  { src: '/projects/content-engine/img/S1.1-Hook.png', alt: 'Stories hook', platform: 'Stories', format: 'Hook Slide', theme: 'light', span: 'tall' },
  { src: '/projects/content-engine/img/S1.5-CTA.png', alt: 'Stories CTA', platform: 'Stories', format: 'CTA Slide', theme: 'light', span: 'tall' },
  { src: '/projects/content-engine/img/S2.1-Hook-(Dark).png', alt: 'Stories hook dark', platform: 'Stories', format: 'Hook Slide', theme: 'dark', span: 'tall' },
  { src: '/projects/content-engine/img/S2.1-Hook.png', alt: 'Stories hook light v2', platform: 'Stories', format: 'Hook Slide v2', theme: 'light', span: 'tall' },
  { src: '/projects/content-engine/img/S2-4-Card-Grid.png', alt: 'Stories card grid', platform: 'Stories', format: 'Card Grid', theme: 'dark' },
  { src: '/projects/content-engine/img/S2-5-CTA.png', alt: 'Stories CTA v2', platform: 'Stories', format: 'CTA Slide v2', theme: 'dark' },
  { src: '/projects/content-engine/img/AD-1-White-Pain-Hook-(SDRs).png', alt: 'Ad pain hook SDRs white', platform: 'Ads', format: 'Pain Hook', theme: 'light' },
  { src: '/projects/content-engine/img/AD-2-White-Stat-Proof-(3-5-).png', alt: 'Ad stat proof white', platform: 'Ads', format: 'Stat Proof', theme: 'light' },
  { src: '/projects/content-engine/img/AD-3-White-Offer-CTA-(7-days).png', alt: 'Ad offer CTA white', platform: 'Ads', format: 'Offer CTA', theme: 'light' },
  { src: '/projects/content-engine/img/AD-4-White-Testimonial.png', alt: 'Ad testimonial white', platform: 'Ads', format: 'Testimonial', theme: 'light' },
  { src: '/projects/content-engine/img/AD-6-Dark-Question-Hook.png', alt: 'Ad question hook dark', platform: 'Ads', format: 'Question Hook', theme: 'dark' },
  { src: '/projects/content-engine/img/AD-8-Dark-Social-Proof-Stats.png', alt: 'Ad social proof dark', platform: 'Ads', format: 'Social Proof', theme: 'dark' },
  { src: '/projects/content-engine/img/AD-9-Dark-Urgency-7-Days.png', alt: 'Ad urgency dark', platform: 'Ads', format: 'Urgency CTA', theme: 'dark' },
  { src: '/projects/content-engine/img/AD-10-Dark-Replace-SDR-Team.png', alt: 'Ad replace SDR team dark', platform: 'Ads', format: 'Bold Claim', theme: 'dark' },
  { src: '/projects/content-engine/img/THR-Carousel-C3-3-DataStat-Dark.png', alt: 'Threads carousel data stat', platform: 'Threads', format: 'Carousel Stat', theme: 'dark' },
  { src: '/projects/content-engine/img/THR-Carousel-C6-1-Hook-Dark.png', alt: 'Threads carousel hook', platform: 'Threads', format: 'Carousel Hook', theme: 'dark' },
  { src: '/projects/content-engine/img/THR-Portrait-S2-L2.2-DataStat-Dark.png', alt: 'Threads portrait data stat', platform: 'Threads', format: 'Portrait Stat', theme: 'dark', span: 'tall' },
]

export default defineProject({
  slug: 'salesmind-content-engine',
  tier: 'card',
  tags: ["content", "ai"],
  status: 'shipped',
  accent: '#f43f5e',
  icon: '🎨',
  stack: ["Figma", "Claude", "CapCut", "Notion", "LinkedIn", "Instagram", "YouTube", "Threads", "Bluesky"],
  gallery: { type: 'content', pieces: PIECES },
  copy: {
    "fr": {
      "title": "AI Content Engine — SalesMind AI",
      "category": "AI Content & Brand",
      "year": "2026",
      "client": "SalesMind AI",
      "headline": "1 thème/semaine → 30 pièces platform-native. 6 canaux. 85% IA.",
      "description": "Stratégie de contenu 12 mois et moteur de production pour SalesMind AI. Système complet : positionnement ICP, roadmap éditoriale 12 mois, design system Figma (55 variables couleur, 82 variables numériques, 49 styles texte, light + dark), et pipeline de production AI-heavy. Un hero asset par semaine cascade en carousels, Reels, hooks Threads, YouTube Shorts, Stories, et annonces payantes sur 6 canaux — jamais copy-paste, toujours platform-native.",
      "architecture": "6 canaux · roadmap 12 mois · système tokens Figma light + dark · production AI-assisted",
      "metrics": [
        {
          "value": "30",
          "label": "pièces par semaine"
        },
        {
          "value": "6",
          "label": "plateformes orchestrées"
        },
        {
          "value": "85%",
          "label": "contenu statique produit par IA"
        },
        {
          "value": "120",
          "label": "demo calls/mois cibles"
        }
      ]
    },
    "en": {
      "title": "AI Content Engine — SalesMind AI",
      "category": "AI Content & Brand",
      "year": "2026",
      "client": "SalesMind AI",
      "headline": "1 theme/week → 30 platform-native pieces. 6 channels. 85% AI-produced.",
      "description": "12-month content strategy and production engine for SalesMind AI — an AI-powered B2B sales agent. Built the full system: ICP-aligned positioning, 12-month editorial roadmap, Figma design system (55 color tokens, 82 number variables, 49 text styles, light + dark), and a weekly AI-heavy production pipeline. One hero asset per week cascades into carousels, Reels, Threads hooks, YouTube Shorts, Stories, and paid ads across 6 channels — never copy-paste, always platform-native.",
      "architecture": "6-channel editorial spine · 12-month roadmap · Figma token system (light + dark) · AI-assisted production",
      "metrics": [
        {
          "value": "30",
          "label": "pieces per week"
        },
        {
          "value": "6",
          "label": "platforms orchestrated"
        },
        {
          "value": "85%",
          "label": "AI-produced static content"
        },
        {
          "value": "120",
          "label": "target demo calls/month"
        }
      ]
    }
  },
})
