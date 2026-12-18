export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyOption {
  name: string;
  verdict: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  /** One-line summary, also used as the page meta description. */
  summary: string;
  headlineMetric: string;
  metrics: CaseStudyMetric[];
  problem: string[];
  options: CaseStudyOption[];
  chose: string[];
  notBuilt: string[];
  outcome: string[];
  differently: string[];
  tags: string[];
  /** Optional Journal post that goes deeper into the technical work. */
  relatedPost?: { slug: string; title: string };
}

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    slug: 'document-agent',
    title: 'Document collection agent: adoption and accuracy',
    category: 'Applied AI · Adoption',
    summary:
      'Raising adoption of an AI agent that collects and checks vendor documents from 17% to 35% in one quarter, and its extraction accuracy from 92% to 98%, high enough to verify vendor details automatically. The grounding behind it became a shared service that 4 more agent teams build on.',
    headlineMetric: '17% → 35% adoption in one quarter',
    metrics: [
      { value: '17% → 35%', label: 'Adoption in one quarter' },
      { value: '92% → 98%', label: 'Extraction accuracy' },
      { value: 'Automatic', label: 'Vendor verification, possible at 98% accuracy' },
      { value: '30K+', label: 'Vendors a month' }
    ],
    problem: [
      'Before a business pays a vendor, it needs some required documents from them, and collecting them by hand is slow. We launched an AI agent that requests these documents, reads them and checks the details. At launch, only 17% of customers used it.',
      'Accuracy was 92%, a big step up from our previous model, but not good enough. Scanned and older documents still failed often enough to leave manual work, and at 92% we could not trust the data to verify a vendor without a person checking.'
    ],
    options: [
      {
        name: 'A pop-up on the home page for every user at login',
        verdict: 'The first proposal. It would reach everyone, but interrupt people who log in to approve or pay bills.'
      },
      {
        name: 'A banner where users already manage vendor documents',
        verdict: 'Chosen. This is where users already are when they think about vendor documents.'
      },
      {
        name: 'Stop at the launch accuracy',
        verdict: 'Rejected. Users would keep checking results by hand, and automatic verification would not be safe.'
      }
    ],
    chose: [
      'I disagreed with the pop-up. Instead of debating UI preferences, I pulled telemetry showing where users already managed these documents, and we agreed to meet them there.',
      'I owned the AI side of the agent and set a higher accuracy bar than launch. Real documents hold sensitive personal data, so I built a synthetic golden dataset with AI. With our AI/ML team, I wrote deterministic and LLM-as-a-judge scorers that run offline and in production, to find every miss and pick the best model at the right cost.',
      'I designed the grounding flow: every extracted value must appear in the OCR text, and a second model decides when the two disagree. Together with guardrails against prompt injection and harmful content, that is how we reached 98% and keep it there.',
      'So the next agent team would not solve this again, I turned the design into a centralized grounding service and taught engineering chapters to use it.'
    ],
    notBuilt: [
      'A home page pop-up. It traded short-term reach for friction in users\' daily work.',
      'One-off accuracy fixes inside this one agent. The grounding work became a shared service.'
    ],
    outcome: [
      'Adoption went from 17% to 35% in one quarter, and kept climbing after that.',
      'Accuracy reached 98%, enough to verify vendor details automatically, with no manual check.',
      'The agent now handles documents for 30K+ vendors a month.',
      'The grounding service sped up time to market for 4 more agent teams.'
    ],
    differently: [
      'Start the adoption work on day one, not after launch.',
      'Instrument the whole funnel earlier (saw the banner, opened the agent, sent a document) so each drop-off has a number from the start.'
    ],
    tags: ['AI Agents', 'Grounding', 'Evals', 'Golden Datasets', 'Product Adoption'],
    relatedPost: { slug: 'document-agent-evals-and-accuracy', title: 'How we raised a document extraction agent from 92% to 98% accuracy' }
  },
  {
    slug: 'unified-add-vendor',
    title: 'Unified add-vendor workflow',
    category: 'Product Workflow · Platform',
    summary:
      'Unifying several separate add-vendor flows into one shared micro-frontend that 8 teams build on, and adding document-based vector search to find vendors already on the payment network. Delivery velocity doubled, network vendor adoption grew 14%, and in-network search returns rose from 42% to 60%.',
    headlineMetric: '+14% network vendor adoption',
    metrics: [
      { value: '+14%', label: 'Network vendor adoption' },
      { value: '42% → 60%', label: 'In-network search return rate' },
      { value: '2×', label: 'Delivery velocity for 8 teams' }
    ],
    problem: [
      'Adding a vendor had grown into many separate flows across several pages. Any new add-vendor feature, from any team, had to be built again in each one, and the flows drifted apart.',
      'That drift cost us network vendors. Matching a new vendor to one already on our payment network did not reach every flow, and where it did run, search missed many vendors who were already there.'
    ],
    options: [
      {
        name: 'Leave the fragmented flows as they are',
        verdict: 'Rejected. Every change would keep costing several times the work, and the flows would keep drifting apart.'
      },
      {
        name: 'Unify them into one micro-frontend, loaded only when a page asks for it',
        verdict: 'Chosen. It meant changes in several places across the product up front, but after that add-vendor is built once and every page gets the same features.'
      }
    ],
    chose: [
      'I drove the decision to unify every flow into one micro-frontend (MFE) that any page loads dynamically from a remote, with a standard data contract between the MFE and its host.',
      'The same MFE renders two ways: in a drawer, so users can add a vendor without leaving a task like entering a bill, or as a full page with document upload, so adding the vendor can be automated.',
      'The MFE records where it was called from, so we could see how people add vendors, whether mid-bill or on their own, and which users rely on each path.',
      'With one flow in place, we added document-based vector search, in a scalable Java microservice, so matching considers more of each vendor\'s documents and finds more vendors already on the network.'
    ],
    notBuilt: [
      'Another copy of each feature in every flow. Features now ship once, in the MFE.',
      'Custom integration code for each host page. The data contract replaced it.'
    ],
    outcome: [
      'Delivery velocity for add-vendor features doubled for the 8 teams that build on the shared flow.',
      'Network vendor adoption grew 14%, because every flow now matches vendors to the network.',
      'In-network search returns rose from 42% to 60%.'
    ],
    differently: [
      'Define the data contracts first, before building the shared flow.'
    ],
    tags: ['Micro-Frontends', 'Module Federation', 'Vector Search', 'Java Microservices', 'Platform Mindset']
  },
  {
    slug: 'polling-to-websockets',
    title: 'Polling to WebSockets migration',
    category: 'Architecture · Influence',
    summary:
      'Moving the front end from constant polling to push over WebSockets on AWS AppSync, with an event design that keeps permissions out of the real-time layer. Weekly calls dropped from 52M to 9M, and push became the standard for new features.',
    headlineMetric: '52M → 9M weekly calls (−82%)',
    metrics: [
      { value: '−82%', label: 'Weekly calls, from 52M to 9M' },
      { value: 'Push', label: 'The standard for new real-time features' }
    ],
    problem: [
      'Our front end pulled for updates on a timer, about 52M calls a week, most returning nothing new. It also left the UI blind to asynchronous work: when an uploaded document finished processing, the UI only found out on its next check.',
      'Polling was every team\'s default, so the change was as much about how people thought as about the technology.'
    ],
    options: [
      {
        name: 'Keep pulling on a timer',
        verdict: 'Rejected. It wastes calls, and the UI is always behind on asynchronous work.'
      },
      {
        name: 'Push events that carry permission-checked data',
        verdict: 'Rejected. The real-time layer would need to know every user\'s permissions, which ties it to business rules and makes it harder to reuse.'
      },
      {
        name: 'Push a notification only, and let the client fetch with normal permission checks',
        verdict: 'Chosen. The real-time layer stays simple and permission-agnostic, and the data still goes through the APIs that already enforce permissions.'
      }
    ],
    chose: [
      'This was mostly an influence problem. I brought the team together and got them thinking about a WebSocket connection to the front end: push instead of constant pull.',
      'I set the design direction. AWS AppSync tells every logged-in user that something happened, like "a document was uploaded", with no data and no permission checks.',
      'The UI then fetches through our normal APIs, so only users allowed to view documents can see it. Permissions stay where they already are, and AppSync stays agnostic of them.',
      'I demoed real-time updates to other engineering squads so they could adopt the same pattern.'
    ],
    notBuilt: [
      'Permission logic in the real-time layer.',
      'Data inside events. Clients fetch it through permission-checked APIs.'
    ],
    outcome: [
      'Weekly calls dropped from 52M to 9M, an 82% cut.',
      'The UI now knows the moment asynchronous work, like a document upload, is done.',
      'Push became the standard for new product features.'
    ],
    differently: [
      'Think earlier about data enrichment. Our events only say that something happened, not what the new data is, so every client has to make a second call to fetch it.',
      'Push harder for GraphQL subscriptions in our product. Letting a subscription carry the data itself, through the same GraphQL layer and permissions, was what we needed for wide adoption across teams.'
    ],
    tags: ['Distributed Systems', 'WebSockets', 'AWS AppSync', 'Event-Driven Architecture', 'Influence Without Authority']
  }
];
