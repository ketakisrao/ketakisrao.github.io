export interface SkillDetail {
  id: string;
  name: string;
  tag: string;
  technologies: string[];
  impact: string;
  highlight?: boolean;
  /** Short headline number shown as a pill, e.g. "17% → 35% adoption". */
  metric?: string;
  /** Slug of the case study page under /work. */
  caseStudySlug?: string;
}

export interface SkillPillar {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  accent: 'primary' | 'secondary' | 'tertiary' | 'sage';
  badge: string;
  skills: SkillDetail[];
}

export const SKILL_PILLARS_DATA: SkillPillar[] = [
  {
    id: 'ai-agentic',
    title: 'AI & Agentic Systems',
    subtitle: 'Production AI agents with grounding, continuous evals and guardrails, built as shared foundations other teams use.',
    icon: 'neurology',
    accent: 'primary',
    badge: 'Core Focus',
    skills: [
      {
        id: 'continuous-evals',
        name: 'Continuous LLM Evaluations',
        tag: 'Reliability & Benchmarks',
        technologies: ['Evaluation Pipelines', 'Golden Datasets', 'Model Guardrails', 'LLM Grounding'],
        impact: 'Defined how the company evaluates production AI agents: continuous eval pipelines and golden datasets that catch hallucinations and regressions before customers see them.'
      },
      {
        id: 'enterprise-document-agent',
        name: 'Document Collection Agent',
        tag: 'Production Agents',
        technologies: ['Grounding', 'Golden Datasets', 'Evals', 'Adoption Tracking'],
        impact: 'Built the shared grounding, golden datasets and evals behind an AI agent that collects and checks vendor documents, a foundation 4 other teams now build on. Accuracy rose from 92% to 98%, high enough to verify vendor details automatically for 30K+ vendors a month, and adoption doubled from 17% to 35% in one quarter.',
        highlight: true,
        metric: '17% → 35% adoption',
        caseStudySlug: 'document-agent'
      },
      {
        id: 'figma-mcp-genai',
        name: 'Figma Connect & MCP GenAI',
        tag: 'Agent Tooling',
        technologies: ['Figma Connect', 'Model Context Protocol (MCP)', 'Live Demos'],
        impact: 'Linked Figma components to our design system through Figma Connect and MCP, so GenAI tools generate production-ready UI code. Ran live demos and docs that grew usage from about 50 to 400+ engineers.',
        metric: '50 → 400+ engineers'
      },
      {
        id: 'agent-security',
        name: 'Autonomous Agent Security',
        tag: 'Information Security',
        technologies: ['Prompt injection', 'PII Protection', 'Least Privilege Access'],
        impact: 'Added security guardrails to the LLM gateway: protection for PII and sensitive data, least-privilege access, prompt injection defense and content moderation.'
      }
    ]
  },
  {
    id: 'staff-leadership',
    title: 'Staff Leadership & Advocacy',
    subtitle: 'Setting technical direction across teams, and making the shared path the easy one.',
    icon: 'handshake',
    accent: 'secondary',
    badge: 'Staff Impact',
    skills: [
      {
        id: 'cross-functional-strategy',
        name: 'Cross-Functional Technical Strategy',
        tag: 'Technical Strategy',
        technologies: ['Cross-Team RFCs', 'PM / UX / Eng Alignment', 'Trade-off Analysis'],
        impact: 'Turned ambiguous AI opportunities into clear technical roadmaps with PM, UX and engineering leads, using cross-team RFCs and contract-first boundaries so several teams could build in parallel.',
        highlight: true
      },
      {
        id: 'stakeholder-alignment',
        name: 'Stakeholder Alignment',
        tag: 'Vision & Alignment',
        technologies: ['Architecture Standards', 'Live Demos', 'Cross-Team Alignment'],
        impact: 'Brought teams from polling to push by demoing real-time WebSockets and aligning stakeholders on one event-driven standard. Weekly calls dropped 82%, from 52M to 9M.',
        caseStudySlug: 'polling-to-websockets'
      },
      {
        id: 'platform-mindset',
        name: 'Micro-Frontend Strategy',
        tag: 'Platform',
        technologies: ['Module Federation', 'Shared Components', 'Data Contracts'],
        impact: 'Defined how micro-frontends share components and interact with one another, so 8 teams could ship vendor features in one place instead of building them separately. Their delivery speed doubled.',
        metric: '8 teams, 2× delivery'
      },
      {
        id: 'eng-community',
        name: 'Mentoring & Engineering Community',
        tag: 'Community & Culture',
        technologies: ['Mentoring', 'Interviewer Training', 'Demos & Docs'],
        impact: 'Mentored engineers into senior-level scope, trained interviewers for Senior+ hiring, and grew adoption of new tools across the org with live demos, walkthroughs and docs.'
      }
    ]
  },
  {
    id: 'hci-frontend',
    title: 'HCI, User Needs & Frontend',
    subtitle: 'Product-minded frontend work, grounded in what customers need and what the data shows.',
    icon: 'devices',
    accent: 'secondary',
    badge: 'User empathy',
    skills: [

      {
        id: 'web-performance-ux',
        name: 'Web Performance',
        tag: 'User Experience',
        technologies: ['Core Web Vitals', 'Apollo Client', 'Caching & Prefetching'],
        impact: 'Led web performance work focused on Core Web Vitals: cut P95 page load times 48% with caching and prefetching, and lowered LCP and layout shift.'
      },
      {
        id: 'unified-add-vendor',
        name: 'Unified Add-Vendor Workflow',
        tag: 'Product Workflow',
        technologies: ['Micro-Frontends', 'Module Federation', 'Vector Search', 'Java Microservices'],
        impact: 'Replaced several add-vendor flows with one shared micro-frontend that every page loads from a remote, so 8 teams ship vendor features once and network matching runs everywhere. Added document-based vector search for vendor matching. Delivery velocity doubled, network vendor adoption grew 14%, and in-network search returns rose from 42% to 60%.',
        highlight: true,
        metric: '+14% network adoption',
        caseStudySlug: 'unified-add-vendor'
      },
      {
        id: 'telemetry-athena',
        name: 'Telemetry Mining',
        tag: 'Quantitative Discovery',
        technologies: ['Real User Monitoring', 'SQL Analytics', 'Feature Telemetry'],
        impact: 'Used feature telemetry and SQL analysis to size product opportunities, find where customers struggle, and decide where to invest next.'
      },
    ]
  },
  {
    id: 'scalable-architecture',
    title: 'Scalable Architecture',
    subtitle: 'Event-driven systems and shared infrastructure that hold up under load.',
    icon: 'lan',
    accent: 'primary',
    badge: 'Scale & Reliability',
    skills: [
      {
        id: 'event-driven-websockets',
        name: 'Event-Driven Cloud, Pub-sub & WebSockets',
        tag: 'Distributed Systems',
        technologies: ['Real-Time WebSockets', 'Event-Driven Architecture', 'Pub Sub'],
        impact: 'Brought teams to a push model over WebSockets on AWS AppSync, with notification-only events so permissions stay in our APIs. Weekly calls dropped from 52M to 9M, and push became the standard for new features.',
        highlight: true,
        metric: '−82% weekly calls',
        caseStudySlug: 'polling-to-websockets'
      },
      {
        id: 'graphql-interceptor',
        name: 'Custom GraphQL Request Interceptor',
        tag: 'API Resilience',
        technologies: ['GraphQL Interceptors', 'Client Debugging', 'Traffic Optimization'],
        impact: 'Built a GraphQL request interceptor that helped engineers debug permission issues, removing 99.4% of API permission errors (about 193K a day).'
      },
      {
        id: 'observability-debugging',
        name: 'System Observability & Tracing',
        tag: 'Reliability & Health',
        technologies: ['Datadog', 'Telemetry Pipelines', 'Observability'],
        impact: 'Built client and service observability in Datadog to trace permission errors and catch cascading failures early. The error dashboard is tracked at the CTO level.'
      }
    ]
  }
];
