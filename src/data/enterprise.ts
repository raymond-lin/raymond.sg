// Enterprise work, one card per area of expertise. No employer names, no dates, no counts of users,
// countries or markets, nothing about managing people. Figures only when broad and true as they stand
// ("more than half"), never an exact percentage. Leave out older work when newer work shows the same skill.
// Facts to keep straight: Raymond reviews vendors' designs (he does not write them) and evaluates and
// chooses vendors; he helped with the Salesforce go-live; security scans are planned with vendors and
// internal teams, and he analyses and resolves the findings (he does not run the scans himself).
// Each card: `lead` is one short first-person sentence; `points` are two or three short, real examples.
// Four cards fill the two-column grid; add a fifth only with a sixth, or the grid ends on a lone card.
export interface EnterpriseItem {
  category: string;
  title: string;
  lead: string;
  points: string[];
}

export const enterprise: EnterpriseItem[] = [
  {
    category: 'Business systems',
    title: 'E-commerce, CRM and CMS',
    lead: 'I evaluate platforms and vendors, review their designs, and see the work through to go-live.',
    points: [
      'Moved a store from SAP Commerce Cloud to Shopline, cutting running costs by more than half',
      'Helped take Salesforce Service and Marketing Cloud live, then configured it and wrote SOQL reports',
      'CMS sites on AEM, Sitecore, Drupal and WordPress',
    ],
  },
  {
    category: 'ITSM · DevOps',
    title: 'From request to release',
    lead: 'I set up how changes are requested, tested and released.',
    points: [
      'Jira Service Management end to end: workflows, automation, and agents and users trained',
      'GitLab CI/CD with approval gates and security scans, each change linked to its request',
      'User acceptance testing with the business before release',
    ],
  },
  {
    category: 'Security · Infrastructure',
    title: 'Finding and fixing vulnerabilities',
    lead: 'I plan security scans with vendors and internal teams, then analyse and resolve what they find.',
    points: [
      'Application and platform scans of Salesforce and our websites',
      'WAF, SSL, DNS and PDPA, with legal and audit teams on compliance gaps',
    ],
  },
  {
    category: 'Analytics',
    title: 'One way to measure every site',
    lead: 'I defined one tracking standard for every regional site and implemented it.',
    points: [
      'GA4, Google Tag Manager and Microsoft Clarity, including on Salesforce Experience Cloud',
      'Traffic and conversions measured the same way in every market',
    ],
  },
];
