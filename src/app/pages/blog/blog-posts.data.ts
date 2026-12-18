export interface BlogPostMeta {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  excerpt: string;
  tags: string[];
}

export const JOURNAL_POSTS_DATA: BlogPostMeta[] = [
  {
    slug: 'document-agent-evals-and-accuracy',
    title: 'How we raised a document extraction agent from 92% to 98% accuracy',
    category: 'AI Evals & Metrics',
    date: 'December 15, 2026',
    readTime: '7 min read',
    summary: 'The method behind a production document extraction agent: a synthetic golden dataset, deterministic and LLM-as-a-judge scorers, grounding against OCR, guardrails and production monitoring.',
    excerpt: 'The method behind a production document extraction agent: a synthetic golden dataset, code and LLM-as-a-judge scorers, grounding against OCR, guardrails and monitoring.',
    tags: ['AI Evals', 'Golden Datasets', 'Grounding', 'Guardrails', 'Observability']
  },
  {
    slug: 'let-your-work-speak',
    title: 'Making your day-to-day work visible to AI',
    category: 'Careers & AI',
    date: 'December 14, 2026',
    readTime: '7 min read',
    summary: 'Most of your best work is invisible from the outside. How to make it readable by people and the AI assistants they ask, so the right opportunities can find you, with an open skill for any portfolio.',
    excerpt: 'Most of your best work is invisible from the outside. How to make it readable by people and the AI assistants they ask.',
    tags: ['AI Discoverability', 'Careers', 'Developer Experience', 'Open Source']
  },
  {
    slug: 'ai-accelerating-path-to-staff-engineer',
    title: 'Moving to staff engineering: five things to unlearn',
    category: 'Staff Engineering & AI',
    date: 'September 24, 2026',
    readTime: '5 min read',
    summary: 'How shifting toward staff engineering is less about adopting new tools and more about trading task execution for system judgment, leverage, and durable outcomes.',
    excerpt: 'How shifting toward staff engineering is less about adopting new tools and more about trading task execution for system judgment, leverage, and durable outcomes.',
    tags: ['Staff Engineering', 'AI Mindset', 'Career Growth', 'Engineering Culture']
  },
  {
    slug: 'making-ai-agents-production-ready',
    title: 'Grounding AI agents for production',
    category: 'AI Engineering & DX',
    date: 'July 8, 2026',
    readTime: '6 min read',
    summary: 'A tactical blueprint using tiered fuzzy matching, log probabilities, and citation verification to eliminate hallucinations in production AI agents.',
    excerpt: 'A tactical blueprint using tiered fuzzy matching, log probabilities, and citation verification to eliminate hallucinations in production AI agents.',
    tags: ['AI Engineering', 'Grounding', 'DX & Enablement']
  },
  {
    slug: 'evals-not-an-afterthought',
    title: 'Testing LLM agents in production with evals',
    category: 'AI Evals & Metrics',
    date: 'July 8, 2026',
    readTime: '5 min read',
    summary: 'Why robust evaluation pipelines must combine deterministic offline checks with live telemetry to catch silent agent regressions early.',
    excerpt: 'Why robust evaluation pipelines must combine deterministic offline checks with live telemetry to catch silent agent regressions early.',
    tags: ['AI Evals', 'Observability', 'Metrics']
  },
  {
    slug: 'securing-the-prompt-beginner-guide',
    title: 'LLM and agent security basics',
    category: 'Developer Education',
    date: 'July 8, 2026',
    readTime: '4 min read',
    summary: 'A practical security guide on defending autonomous LLM agents against prompt injections, data leakage, and untrusted execution boundaries.',
    excerpt: 'A practical guide on defending autonomous LLM agents against prompt injections, data leakage, and untrusted execution boundaries.',
    tags: ['Developer Education', 'Prompt Security', 'InfoSec']
  }
];
