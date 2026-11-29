// Enterprise work as the stages of delivery, from requirement to running system.
// No employer names, no dates, no counts of users, countries or markets, nothing about managing people.
// Figures only when broad and true as they stand ("more than half"), never an exact percentage.
// Leave out older work when newer work shows the same skill.
// Design documents: Raymond reviews the vendor's; he evaluates and chooses vendors himself.
// Each stage: `what` is one short first-person sentence; `examples` are two or three short, real pieces of work.
// Security: Raymond plans the scans with vendors and internal teams and resolves findings; he does not run them himself.
export interface Stage {
  stage: string;
  what: string;
  examples: string[];
}

export const stages: Stage[] = [
  {
    stage: 'Requirements and design',
    what: 'I choose vendors and review their designs before anything is built.',
    examples: [
      'Platform and vendor evaluation for an e-commerce move',
      'Impact checks on dependencies, APIs, performance and security',
    ],
  },
  {
    stage: 'Build and configure',
    what: 'I configure platforms and connect them through APIs.',
    examples: [
      'Moved a store from SAP Commerce Cloud to Shopline, cutting running costs by more than half',
      'Salesforce Service and Marketing Cloud: go-live, configuration and SOQL reports',
      'Payment integrations reviewed against PCI DSS',
    ],
  },
  {
    stage: 'Test and release',
    what: 'I make sure every change is tested and approved before it ships.',
    examples: [
      'GitLab CI/CD with approval gates and security scans',
      'User acceptance testing with the business',
    ],
  },
  {
    stage: 'Secure',
    what: 'I plan security scans with vendors and internal teams, then analyse and resolve what they find.',
    examples: [
      'Application and platform scans of Salesforce and our websites',
      'WAF, SSL, DNS and PDPA, with legal and audit teams',
    ],
  },
  {
    stage: 'Run and improve',
    what: 'I keep systems running, improve them, and hold vendors to their service levels.',
    examples: [
      'Jira Service Management set up end to end, with agents and users trained',
      'One GA4 and GTM tracking standard across sites',
      'Brand sites on AEM, Sitecore, Drupal, WordPress and Experience Cloud',
    ],
  },
];
