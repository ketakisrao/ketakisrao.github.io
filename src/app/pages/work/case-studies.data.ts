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
}

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    slug: 'w9-agent',
    title: 'W9 collection agent: adoption and accuracy',
    category: 'Applied AI · Adoption',
    summary:
      'Raising adoption of an AI agent that collects and checks vendor W9s from 17% to 35% in one quarter, and its extraction accuracy from 92% to 98%.',
    headlineMetric: '17% → 35% adoption in one quarter',
    metrics: [
      { value: '17% → 35%', label: 'Adoption in one quarter, later about 60%' },
      { value: '92% → 98%', label: 'Extraction accuracy (old LayoutLM baseline: 70%)' },
      { value: '51% → 57%', label: '30-day effectiveness' },
      { value: '30K+', label: 'Vendors a month, about 90K W9s for 30K users' }
    ],
    problem: [
      'Before a business pays a vendor, it needs the vendor\'s W9. Collecting W9s by hand is slow: emails go back and forth, forms come back incomplete, and someone has to type the details in.',
      'We launched an AI agent that requests W9s from vendors, reads them and checks the details. At launch, only 17% of customers used it.',
      'Accuracy at launch was 92%. The team was satisfied, because our previous in-house LayoutLM model was at 70%. But scanned and older W9 formats still failed often enough to leave manual work for users.'
    ],
    options: [
      {
        name: 'A pop-up on the home page for every user at login',
        verdict: 'This was the PM\'s proposal. It would reach everyone, but it would interrupt people who log in to approve or pay bills.'
      },
      {
        name: 'A permanent banner on the Tax Info tab of the vendor details page',
        verdict: 'Chosen. This is where users already are when they think about vendor tax forms. Telemetry showed 30,000 unique users managing W9s on that tab.'
      },
      {
        name: 'Stop at the launch accuracy',
        verdict: '92% met the launch bar and beat the old model. But the remaining errors still created manual work, so I pushed for more.'
      }
    ],
    chose: [
      'I disagreed with the home page pop-up. Instead of debating UI preferences, I pulled telemetry to size the opportunity and showed the PM and product team that 30,000 users were already working with W9s on the Tax Info tab. We agreed to meet users there, at the point of intent.',
      'For accuracy, I kept my manager informed that this was worth the time, then worked with our analytics and data science teams to isolate the failure modes across messy, legacy and scanned vendor documents.',
      'I cleaned and structured real vendor data to ground the extraction, and built a golden dataset and evaluation pipeline so we could raise accuracy without regressions.',
      'Rather than keep these as one-off fixes, I used the design as the blueprint for a centralized grounding service, and taught engineering chapters how to use it.'
    ],
    notBuilt: [
      'A home page pop-up for every user. It would have traded short-term reach for friction in users\' daily work.',
      'One-off accuracy fixes inside the W9 agent. The grounding work became a shared service other agent teams could use.'
    ],
    outcome: [
      'Adoption went from 17% to 35% in one quarter, and later reached about 60%.',
      'Accuracy went from 92% to 98%.',
      '30-day effectiveness went from 51% to 57%.',
      'The agent handles about 90K W9s for about 30K users, covering 30K+ vendors a month.',
      'The centralized grounding service sped up time to market for 4 more agent teams.'
    ],
    differently: [
      'Start the adoption work on day one, not after launch.',
      'Instrument the whole funnel earlier (saw the banner, opened the agent, finished a W9) so each drop-off has a number from the start.'
    ],
    tags: ['AI Agents', 'Grounding', 'Evals', 'Golden Datasets', 'Product Adoption']
  },
  {
    slug: 'unified-add-vendor',
    title: 'Unified add-vendor workflow',
    category: 'Product Workflow · Platform',
    summary:
      'Unifying several add-vendor flows into one, so the main system\'s automations apply everywhere, and adding vector search for vendor matching. In-network search returns rose from 42% to 60%, and network vendor adoption grew 14%.',
    headlineMetric: '+14% network vendor adoption',
    metrics: [
      { value: '+14%', label: 'Network vendor adoption' },
      { value: '42% → 60%', label: 'In-network search return rate' }
    ],
    problem: [
      'Users could add a vendor from many places in the product. The main add-vendor flow ran our automations, including matching the vendor to businesses already on our payment network. The side flows did not.',
      'So depending on where a user started, they got a different experience, and many vendors were created outside the network. That meant slower payments for users and lost network growth for the business.',
      'Each side flow belonged to a different team, and each team had good reasons for how it worked. Nobody owned the whole picture.'
    ],
    options: [
      {
        name: 'Copy the automations into every side flow',
        verdict: 'Fast to start, but every future change would need to land in many places. The flows would drift apart again.'
      },
      {
        name: 'Clean up after the fact with a matching job',
        verdict: 'Fixes data, not the experience. Users would still miss the match at the moment they need it.'
      },
      {
        name: 'One shared add-vendor flow that every entry point uses',
        verdict: 'Chosen. Build it once, and every flow gets the automations, vendor matching and future improvements for free.'
      }
    ],
    chose: [
      'I pulled telemetry to show how many vendors came in through each flow and how many missed network matching. That number became our shared ground truth.',
      'I brought together the owning teams, PM and UX and agreed on one definition of success: more vendors connected to the network, with no extra steps for users. Once we agreed on the goal, the technical choice was easy.',
      'I built the shared flow so each team could adopt it with little effort.',
      'Matching was the other half of the problem. Exact matching on names and details missed many vendors who were already on the network. I integrated a vector-based document search model into a scalable Java microservice, so a new vendor is matched to existing network vendors even when the details do not match exactly.'
    ],
    notBuilt: [
      'A big-bang rewrite of every flow. Teams moved over one at a time, so no one had to stop their own roadmap.',
      'Team-specific variants of the flow. Where a team needed something different, we added it to the shared flow so everyone benefited.'
    ],
    outcome: [
      'Network vendor adoption grew by 14%.',
      'In-network search return rates rose from 42% to 60% across the vendor ecosystem.',
      'Main-system automations now run no matter where a user adds a vendor.',
      'New improvements to vendor creation ship once and reach every entry point.'
    ],
    differently: [
      'Write down the shared ownership model sooner. Agreeing who owns the shared flow took longer than building it.',
      'Track user-level outcomes, like time to first payment, alongside network adoption.'
    ],
    tags: ['Product Engineering', 'Platform Mindset', 'Stakeholder Alignment', 'Vector Search', 'Java Microservices']
  },
  {
    slug: 'polling-to-websockets',
    title: 'Polling to WebSockets migration',
    category: 'Architecture · Influence',
    summary:
      'Replacing client polling with event-driven WebSockets on AWS AppSync. Weekly calls dropped from 52M to 9M, and the pattern became the standard for new features.',
    headlineMetric: '52M → 9M weekly calls (−82%)',
    metrics: [
      { value: '−82%', label: 'Weekly calls, from 52M to 9M' },
      { value: 'Real time', label: 'Updates reach users when they happen, not on the next poll' }
    ],
    problem: [
      'Our web clients polled the backend on a timer to check for updates. Across the product, that added up to about 52M calls a week.',
      'Most of those calls returned nothing new. They cost money, added load, and still left users waiting until the next poll to see a change.',
      'Polling was the default in many squads. Changing it was less a technical problem than a habit problem.'
    ],
    options: [
      {
        name: 'Poll less often',
        verdict: 'Fewer calls, but slower updates for users. It trades one problem for another.'
      },
      {
        name: 'Server-sent events',
        verdict: 'Simpler than WebSockets for one-way updates, but it did not fit our existing infrastructure and real-time needs as well.'
      },
      {
        name: 'Event-driven WebSockets on top of pub/sub',
        verdict: 'Chosen. The server pushes a message only when something changes. More moving parts, but the right long-term model.'
      }
    ],
    chose: [
      'I wrote a short design doc with the options above and their tradeoffs, and asked the squads who would use it to review it before I built anything.',
      'I moved clients to event-driven WebSocket subscriptions on AWS AppSync, so the server sends an update only when data changes.',
      'I planned for the hard parts up front: reconnects, missed messages, authentication on long-lived connections, and a fallback to polling when a connection drops.',
      'Then I demonstrated it. I ran live demos for other squads that showed real-time updates side by side with polling, with the call volume next to each. Seeing it working did more than any document.'
    ],
    notBuilt: [
      'A custom real-time framework. We used the platform\'s existing pub/sub so squads did not have to learn something new.',
      'A forced migration. Squads adopted it when they saw the benefit, which kept trust high.'
    ],
    outcome: [
      'Weekly calls dropped from 52M to 9M, an 82% cut.',
      'Users see changes as they happen instead of on the next poll.',
      'Other squads adopted the same pattern after the demos, and it became the standard for new product features.'
    ],
    differently: [
      'Publish a short migration guide with the first demo, so squads can move without waiting on me.',
      'Track user-facing latency from the start, not only call volume.'
    ],
    tags: ['Distributed Systems', 'WebSockets', 'Event-Driven Architecture', 'Influence Without Authority']
  }
];
