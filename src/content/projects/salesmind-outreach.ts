import type { WorkflowImage } from '@/components/WorkflowGallery'
import type { CodeFile } from '@/components/CodeViewer'
import { defineProject } from './types'

const IMAGES: WorkflowImage[] = [
  {
    src: '/projects/n8n-outreach/img/full-workflow.png',
    alt: 'Full n8n outreach automation workflow',
    label: 'Full pipeline overview',
    description: '9 sequential stages, 21 LLM nodes, 4 parallel branches — the complete outreach engine',
    wide: true,
  },
  {
    src: '/projects/n8n-outreach/img/workflow-part-1.png',
    alt: 'n8n workflow part 1 — entry & validation',
    label: 'Stage 1 — Entry & validation',
    description: 'Dual-entry validation with schema enforcement',
  },
  {
    src: '/projects/n8n-outreach/img/workflow-part-2.png',
    alt: 'n8n workflow part 2 — parallel branches',
    label: 'Stage 2–5 — 4 parallel branches',
    description: 'Language detection, personalization, KB retrieval, touchpoint parsing — concurrently',
  },
  {
    src: '/projects/n8n-outreach/img/workflow-part-3.png',
    alt: 'n8n workflow part 3 — strategy & generation',
    label: 'Stage 6–7 — Strategy & generation',
    description: 'Buyer classification feeds into strategy, then multi-touchpoint message generation',
  },
  {
    src: '/projects/n8n-outreach/img/workflow-part-4.png',
    alt: 'n8n workflow part 4 — quality gate & delivery',
    label: 'Stage 8–9 — Quality gate & delivery',
    description: 'Output contract enforcement with retry logic before production API delivery',
  },
  {
    src: '/projects/n8n-outreach/img/llm-language-detection.png',
    alt: 'LLM language detection node detail',
    label: 'LLM language detection',
    description: 'Prompt-level language enforcement — the highest-priority rule in the generation contract',
  },
  {
    src: '/projects/n8n-outreach/img/output-example-TP3.png',
    alt: 'Output example — touchpoint 3',
    label: 'Output — touchpoint 3',
    description: 'Real generated message: 2 paragraphs, Hemingway grade 6, yes/no close, 500 char limit',
  },
  {
    src: '/projects/n8n-outreach/img/output-exemple-TP-4-5.png',
    alt: 'Output examples — touchpoints 4 & 5',
    label: 'Output — touchpoints 4–5',
    description: 'Follow-up sequence messages with escalating urgency, same contract enforced',
  },
]

const CODE_FILES: CodeFile[] = [
  {
    filename: 'rules.json',
    language: 'json',
    description:
      'Message generation contract — 13 strict rules injected into every LLM call. Language lock, tone control, formatting hard limits.',
    content: `let rules = \`MESSAGE GENERATION RULES

You must follow every rule below exactly.
If two rules seem to conflict, follow the more restrictive rule.
Do not ignore, relax, reinterpret, or override any rule.

1. LANGUAGE RULE
The campaign language is the ONLY language allowed in messages.
Write every single word of every message in the campaign language.
Even if the strategy, instructions, or prospect data are in English,
the message must be in the campaign language.
Do NOT mix languages. Zero exceptions.
This is the highest priority rule.

2. PERSONALIZATION & SAFETY
Use only verified, observable, explicit information.
Never invent facts about the prospect OR the sender's service.
Never infer unconfirmed details.

4. MESSAGE COMPLETION
Generate exactly one message for every required touchpoint.
Never skip a touchpoint.

6. TONE AND VOCABULARY
Write like a colleague in a hallway chat. Professional but relaxed.
Do not flatter. Do not compliment. Do not congratulate.
No amplifying adjectives: "huge", "amazing", "incredible".

8. SENTENCE LENGTH AND COUNT
Each sentence must be 10 words or less.
The default is 2 to 3 sentences in the body.

9. QUESTION RULE
Every message touchpoint MUST end with exactly one closed yes/no question.
The question MUST be answerable with ONLY "yes" or "no", 10 words or less.

10. CHARACTER LIMIT
Each message must be 500 characters maximum.

11. SIMPLICITY TARGET
Target Hemingway grade 6 or lower.
Short sentences (under 10 words). Common everyday words.
Subject + verb + object. No subordinate clauses.

12. BUZZWORDS BLACKLIST
scalable, enablement, empower, leverage, precision, complexity,
streamline, optimize, synergy, robust, holistic, facilitate, utilize,
implement, structured, alignment, operational, strategic

13. FORMATTING - HARD LIMIT
Do not use dashes. Use periods or commas instead.
HARD LIMIT: Every message must have EXACTLY 2 paragraphs.
Never 1. Never 3. Never more.

18. GREETING RULE
The first touchpoint MUST open with a greeting + "thanks for connecting".
Examples: "Hi Steven, thanks for connecting." (en)
          "Bonjour Mathieu, ravi d'etre en contact." (fr)

27. FORMALITY
In French: ALWAYS use "vous". NEVER use "tu".
In German: ALWAYS use "Sie". NEVER use "du".
In Spanish: ALWAYS use "usted". NEVER use "tu".
\`;

return [{ json: { rules } }];`,
  },
  {
    filename: 'sanitize.js',
    language: 'js',
    description:
      'Post-generation deterministic cleanup (V5.7) — URL protection, dash normalization, 2-paragraph enforcement, LinkedIn char limit flagging.',
    content: `// NODE: Sanitize Messages (V5.7)
// Deterministic cleanup for LinkedIn delivery.
// URL protection via placeholder/restore pattern.
// HARD LIMIT: enforces max 2 paragraphs.

const input = $input.first().json;
const touchpoints = input.touchpoints || {};
const dashRegex = /[\\u2012\\u2013\\u2014\\u2015\\u2212]/g;
const smartSingleQuoteRegex = /[\\u2018\\u2019]/g;
const smartDoubleQuoteRegex = /[\\u201C\\u201D]/g;
const asteriskRegex = /\\*/g;

function protectURLs(text) {
  const store = [];
  const protected_ = text.replace(/https?:\\/\\/[^\\s]+/g, (url) => {
    store.push(url);
    return \`__SMURL_\${store.length - 1}__\`;
  });
  return { text: protected_, store };
}

function restoreURLs(text, store) {
  return text.replace(/__SMURL_(\\d+)__/g,
    (_, i) => store[parseInt(i, 10)]);
}

const processedTouchpoints = {};
for (const key in touchpoints) {
  const tp = touchpoints[key];
  if (!tp || typeof tp.message !== 'string') {
    processedTouchpoints[key] = tp; continue;
  }

  let msg = tp.message;
  let urlStore = [];
  ({ text: msg, store: urlStore } = protectURLs(msg));

  msg = msg.replace(dashRegex, ',').replace(asteriskRegex, '');
  msg = msg.replace(smartSingleQuoteRegex, "'")
           .replace(smartDoubleQuoteRegex, '"');
  msg = msg.replace(/ {2,}/g, ' ')
           .replace(/\\n{3,}/g, '\\n\\n').trim();

  // HARD LIMIT: enforce max 2 paragraphs
  const paragraphs = msg.split(/\\n\\n+/).filter(p => p.trim() !== '');
  if (paragraphs.length > 2) {
    msg = paragraphs[0] + '\\n\\n' + paragraphs.slice(1).join(' ');
  }

  msg = restoreURLs(msg, urlStore);
  const charCount = msg.length;

  processedTouchpoints[key] = {
    rawMessage: tp.message,
    message: msg,
    rationale: tp.rationale || {},
    charCount,
    exceedsConnectionLimit: charCount > 300,
    exceedsMessageLimit: charCount > 8000,
  };
}

return [{ json: { touchpoints: processedTouchpoints } }];`,
  },
]

export default defineProject({
  slug: 'salesmind-outreach',
  tier: 'showcase',
  tags: ["ai", "agents", "automation"],
  status: 'shipped',
  accent: '#7c3aed',
  icon: '⚡',
  stack: ["n8n", "Google Vertex AI", "Gemini", "LangChain", "Python", "REST APIs"],
  gallery: {
    type: 'workflow',
    images: IMAGES,
    codeFiles: CODE_FILES,
    intro: "Real screenshots from the production n8n instance — 9 stages, 21 LLM nodes. Click any image to open the full-resolution lightbox.",
    codeIntro: "Two real artifacts from the pipeline: the generation contract injected into every LLM call, and the deterministic sanitizer that runs post-generation before LinkedIn delivery.",
  },
  copy: {
    "fr": {
      "title": "AI B2B Outreach Engine",
      "category": "AI Automation",
      "year": "2026",
      "client": "SalesMind AI",
      "headline": "LinkedIn → messages hyper-personnalisés, 100% automatisé.",
      "description": "Pipeline IA de bout en bout qui transforme des données LinkedIn brutes en séquences de prospection multi-touchpoints. 9 étapes séquentielles : validation d'entrée, 4 branches parallèles (détection de langue, hooks de personnalisation, base de connaissances, parsing de touchpoints), classification acheteur, génération de stratégie, génération de messages, quality gate, et livraison API avec retry logic.",
      "architecture": "9 étapes · 4 branches parallèles · 21 nœuds LLM · Modèle primaire/fallback par appel",
      "metrics": [
        {
          "value": "21",
          "label": "nœuds LLM orchestrés"
        },
        {
          "value": "9",
          "label": "étapes de pipeline"
        },
        {
          "value": "3×",
          "label": "retry avec fallback"
        },
        {
          "value": "100%",
          "label": "contrat de sortie respecté"
        }
      ]
    },
    "en": {
      "title": "AI B2B Outreach Engine",
      "category": "AI Automation",
      "year": "2026",
      "client": "SalesMind AI",
      "headline": "LinkedIn → hyper-personalized messages, fully automated.",
      "description": "End-to-end AI pipeline that transforms raw LinkedIn prospect data into multi-touchpoint outreach sequences. 9 sequential AI stages: dual-entry validation, 4 parallel branches (language detection, personalization hooks, knowledge base, touchpoint parsing), buyer classification, strategy generation, message generation, quality gate, and production API delivery with retry logic.",
      "architecture": "9-stage pipeline · 4 parallel branches · 21 LLM nodes · Primary/fallback model per call",
      "metrics": [
        {
          "value": "21",
          "label": "LLM nodes orchestrated"
        },
        {
          "value": "9",
          "label": "pipeline stages"
        },
        {
          "value": "3×",
          "label": "retry with fallback"
        },
        {
          "value": "100%",
          "label": "output contract enforced"
        }
      ]
    }
  },
})
