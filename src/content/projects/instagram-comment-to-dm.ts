import type { WorkflowImage } from '@/components/WorkflowGallery'
import type { CodeFile } from '@/components/CodeViewer'
import { defineProject } from './types'

const IMAGES: WorkflowImage[] = [
  {
    src: '/projects/instagram-bot/keyword-comment-workflow.png',
    alt: 'Main n8n workflow — Instagram comment listener',
    label: 'Workflow 1 — Comment listener',
    description:
      'Webhook entry point. A Switch node routes Instagram events by type (comment vs DM), then dedupe + keyword lookup against a Google Sheets registry.',
    wide: true,
  },
  {
    src: '/projects/instagram-bot/anwsr-message-workflow.png',
    alt: 'Sub-workflow — DM distributor',
    label: 'Workflow 2 — DM distributor',
    description:
      'Dedicated sub-workflow called by the main one. Looks up the resource URL for the matched keyword and delivers it via the Instagram Graph API.',
    wide: true,
  },
  {
    src: '/projects/instagram-bot/output-comment-example.png',
    alt: 'Example of an automated public comment reply',
    label: 'Public reply — in production',
    description:
      'The bot acknowledges the comment publicly and instructs the user to DM the keyword to receive the resource.',
  },
  {
    src: '/projects/instagram-bot/output-message-example.png',
    alt: 'Example of an automated DM delivering the resource',
    label: 'DM with resource — in production',
    description:
      'Resource URL pulled from the Google Sheets mapping and delivered in DM via the Instagram Graph API.',
  },
]

const CODE_FILES: CodeFile[] = [
  {
    filename: 'event-router.json',
    language: 'json',
    description:
      'Switch node that splits the Instagram webhook into two routes: comments and direct messages. First point of intelligence — disambiguates the event type before any business logic runs.',
    content: `// n8n Switch node — Instagram webhook event router
// Splits a single Instagram webhook into 2 typed routes.

{
  "type": "n8n-nodes-base.switch",
  "rules": {
    "values": [
      {
        "outputKey": "Comment route",
        "conditions": {
          "combinator": "and",
          "conditions": [
            {
              "leftValue": "={{ $json.body.entry[0].changes[0].value.media }}",
              "operator": { "type": "object", "operation": "exists" }
            }
          ]
        }
      },
      {
        "outputKey": "Message route",
        "conditions": {
          "combinator": "and",
          "conditions": [
            {
              "leftValue": "={{ $json.body.entry[0].messaging[0].message }}",
              "operator": { "type": "object", "operation": "notEmpty" }
            }
          ]
        }
      }
    ]
  }
}`,
  },
  {
    filename: 'dedupe-and-keyword-match.json',
    language: 'json',
    description:
      'The business core: dedupe (one trigger per user per post) + keyword lookup against a Google Sheets registry. Adding a new lead magnet = appending a row, no redeploy.',
    content: `// Pipeline excerpt — dedupe + keyword match
// commenter_id + media_id is the dedupe key.
// keyword lookup hits an "active=true" filter so rows can be paused
// in Google Sheets without removing them.

// 1) Extract canonical fields from the raw webhook payload
{
  "type": "n8n-nodes-base.set",
  "name": "get data",
  "assignments": [
    { "name": "commenter_id",       "value": "={{ $json.body.entry[0].changes[0].value.from.id }}" },
    { "name": "commenter_username", "value": "={{ $json.body.entry[0].changes[0].value.from.username }}" },
    { "name": "comment_text",       "value": "={{ $json.body.entry[0].changes[0].value.text }}" },
    { "name": "comment_id",         "value": "={{ $json.body.entry[0].changes[0].value.id }}" },
    { "name": "media_id",           "value": "={{ $json.body.entry[0].changes[0].value.media.id }}" },
    { "name": "media_type",         "value": "={{ $json.body.entry[0].changes[0].value.media.media_product_type }}" }
  ]
}

// 2) DB check — lookup historical (commenter_id, media_id) in commenter_list
{
  "type": "n8n-nodes-base.googleSheets",
  "name": "DB check",
  "documentId": "[YOUR_SHEET_ID]",
  "sheet": "commenter_list",
  "filters": [
    { "lookupColumn": "commenter_id", "lookupValue": "={{ $json.commenter_id }}" },
    { "lookupColumn": "media_id",     "lookupValue": "={{ $json.media_id }}" }
  ]
}

// 3) IF guard — proceed ONLY if no prior trigger exists for this (user, post)
{
  "type": "n8n-nodes-base.if",
  "name": "Already commented this post?",
  "combinator": "and",
  "conditions": [
    { "leftValue": "={{ $json.commenter_id }}", "operator": "notExists" },
    { "leftValue": "={{ $json.media_id }}",     "operator": "notExists" }
  ]
}

// 4) Keyword lookup — match the (lowercased, trimmed) comment text
//    against the resource_map sheet, filtered to active rows only
{
  "type": "n8n-nodes-base.googleSheets",
  "name": "Get row(s) in sheet",
  "documentId": "[YOUR_SHEET_ID]",
  "sheet": "resource_map",
  "filters": [
    { "lookupColumn": "active",  "lookupValue": "true" },
    { "lookupColumn": "keyword", "lookupValue": "={{ $('get data').item.json.comment_text.toLowerCase().trim() }}" }
  ]
}

// 5) IF guard — only continue if a keyword row was actually returned
{
  "type": "n8n-nodes-base.if",
  "name": "keyword ?",
  "combinator": "and",
  "conditions": [
    { "leftValue": "={{ $json.keyword }}", "operator": "notEmpty" }
  ]
}`,
  },
  {
    filename: 'dm-distributor.json',
    language: 'json',
    description:
      'The sub-workflow called once a keyword is matched. Looks up the resource URL by keyword and sends a DM through the Instagram Graph API. Lives in its own workflow file for separation of concerns.',
    content: `// Sub-workflow — DM distributor
// Triggered by the main workflow via Execute Workflow node.
// Receives the raw Instagram event in passthrough mode.

// 1) Trigger — entry from the calling workflow
{
  "type": "n8n-nodes-base.executeWorkflowTrigger",
  "name": "When Executed by Another Workflow",
  "inputSource": "passthrough"
}

// 2) Resolve resource_url from the keyword the user sent in DM
{
  "type": "n8n-nodes-base.googleSheets",
  "name": "Get row(s) in sheet",
  "documentId": "[YOUR_SHEET_ID]",
  "sheet": "resource_map",
  "options": { "returnFirstMatch": true },
  "filters": [
    { "lookupColumn": "keyword",
      "lookupValue": "={{ $json.body.entry[0].messaging[0].message.text }}" }
  ]
}

// 3) Project the fields needed by the Graph API call
{
  "type": "n8n-nodes-base.set",
  "name": "Edit Fields",
  "assignments": [
    { "name": "timestamp",    "value": "={{ $('When Executed by Another Workflow').item.json.body.entry[0].messaging[0].timestamp }}" },
    { "name": "sender_id",    "value": "={{ $('When Executed by Another Workflow').item.json.body.entry[0].messaging[0].sender.id }}" },
    { "name": "recipient_id", "value": "={{ $('When Executed by Another Workflow').item.json.body.entry[0].messaging[0].recipient.id }}" },
    { "name": "text_message", "value": "={{ $('When Executed by Another Workflow').item.json.body.entry[0].messaging[0].message.text }}" }
  ]
}

// 4) Deliver the resource via Instagram Graph API
{
  "type": "n8n-nodes-base.httpRequest",
  "name": "HTTP Request",
  "method": "POST",
  "url":    "=https://graph.instagram.com/{{ $json.recipient_id }}/messages",
  "authentication": "[REDACTED — Bearer]",
  "jsonBody": {
    "recipient": { "id": "={{ $json.sender_id }}" },
    "message":   { "text": "Voici la ressource 👉 {{ $('Get row(s) in sheet').item.json.resource_url }}" }
  }
}`,
  },
]

export default defineProject({
  slug: 'instagram-comment-to-dm',
  tier: 'card',
  tags: ["automation"],
  status: 'live',
  accent: '#f97316',
  icon: '📱',
  stack: ["n8n", "Instagram Graph API", "Google Sheets API", "Webhooks"],
  gallery: {
    type: 'workflow',
    images: IMAGES,
    codeFiles: CODE_FILES,
    intro: "Real screenshots from the production n8n instance — two workflows, one Google Sheets registry, zero redeploy to add a new lead magnet. Click any image to open the full-resolution lightbox.",
    codeIntro: "Three sanitized excerpts from the production workflows: the event router that disambiguates comments from DMs, the dedupe + keyword-match core, and the DM-distributor sub-workflow. All webhook IDs, document IDs and credentials redacted.",
  },
  copy: {
    "fr": {
      "title": "Instagram Comment-to-DM Automation",
      "category": "Automation Social Media",
      "year": "2026",
      "client": "Projet personnel",
      "headline": "Les commentaires deviennent un canal de distribution — keyword en input, ressource en DM.",
      "description": "Système d'automation Instagram qui transforme les commentaires en funnel de distribution de ressources. Les events webhook sont routés par type (commentaire vs DM) via un Switch node, puis matchés contre un registre de mots-clés en Google Sheets. Sur match, le bot répond publiquement au commentaire ET déclenche un sous-workflow dédié qui livre la ressource correspondante en DM via l'Instagram Graph API. Protection anti-spam native au niveau data : un lookup commenter_id + media_id bloque tout second trigger sur le même post. Ajouter un nouveau lead magnet = ajouter une ligne dans Google Sheets — aucun redéploiement.",
      "architecture": "Routeur d'events webhook · Registre keywords Google Sheets · Dédup via Sheets · Sous-workflow DM",
      "metrics": [
        {
          "value": "2",
          "label": "workflows orchestrés"
        },
        {
          "value": "1",
          "label": "trigger par user par post"
        },
        {
          "value": "0",
          "label": "redéploiement par ressource"
        },
        {
          "value": "2",
          "label": "types d'events Instagram routés"
        }
      ]
    },
    "en": {
      "title": "Instagram Comment-to-DM Automation",
      "category": "Social Automation",
      "year": "2026",
      "client": "Personal project",
      "headline": "Comments become a distribution channel — keyword in, resource in DM.",
      "description": "Real-time Instagram automation that turns post comments into a content distribution funnel. Webhook events are routed by type (comment vs DM) through a Switch node, then matched against a Google Sheets keyword registry. On match, the bot replies publicly to the comment AND triggers a dedicated sub-workflow that delivers the corresponding resource via DM through the Instagram Graph API. Anti-spam is built-in at the data layer: a commenter_id + media_id lookup blocks any second trigger on the same post. Adding a new lead magnet means appending a row in Google Sheets — no redeploy.",
      "architecture": "Webhook event router · Google Sheets keyword registry · Sheets-based dedupe · Sub-workflow DM distributor",
      "metrics": [
        {
          "value": "2",
          "label": "workflows orchestrated"
        },
        {
          "value": "1",
          "label": "trigger per user per post"
        },
        {
          "value": "0",
          "label": "redeploys to add a resource"
        },
        {
          "value": "2",
          "label": "Instagram event types routed"
        }
      ]
    }
  },
})
