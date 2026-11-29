// Enterprise work, one card per area of expertise. No employer names, no dates, no counts of users,
// countries or markets, no cost figures, nothing about managing people.
// Each card is two or three `points`, each starting with what Raymond did ("Led", "Set up", "Ran"),
// so there is no separate role line repeating the description. Credit vendors and partners for their
// part. Name each system once, inside a point; there is no tools line (the full list is in src/data/tools.ts).
// Two points per card; three only when a card covers three different systems.
// Four cards fill the two-column grid; add a fifth only with a sixth, or the grid ends on a lone card.
// Order: strongest first for solution delivery.
export interface EnterpriseItem {
  category: string;
  title: string;
  points: string[];
}

export const enterprise: EnterpriseItem[] = [
  {
    category: 'Business systems',
    title: 'E-commerce, CRM and CMS platforms',
    points: [
      'Led the move of a direct-to-consumer store from SAP Commerce Cloud to Shopline with the vendor, with its UI/UX and integrations redesigned.',
      'Helped take Salesforce Service Cloud and Marketing Cloud live, then handled bug fixes, enhancements and change requests.',
      'Looked after brand sites on AEM, Sitecore, Drupal, WordPress and Experience Cloud.',
    ],
  },
  {
    category: 'ITSM · DevOps',
    title: 'From request to release',
    points: [
      'Set up Jira Service Management end to end, so users, agents and vendors raise issues, change and service requests in one place.',
      'Set up GitLab and approval-gated CI/CD for Salesforce and Business Central, with security scans, every change linked to its request and pipeline standards the vendor follows.',
    ],
  },
  {
    category: 'Security · Infrastructure',
    title: 'Finding and fixing vulnerabilities',
    points: [
      'Ran regular application and platform scans of Salesforce and the websites my team looks after, and handled vulnerability incidents with vendors and teams until each was fixed.',
      'Looked after WAF rules, SSL certificates, domains and DNS, in line with PDPA.',
    ],
  },
  {
    category: 'Analytics',
    title: 'One way to measure every site',
    points: [
      'Defined one tracking standard for every regional site, so traffic and conversions are measured alike.',
      'Implemented it with GA4, Google Tag Manager and Microsoft Clarity.',
    ],
  },
];
