// Enterprise work as the stages of delivery, from requirement to running system.
// No employer names, no dates, no counts of users, countries or markets, nothing about managing people.
// Figures only when broad and true as they stand ("more than half"), never an exact percentage.
// Leave out older work when newer work shows the same skill.
// Design documents: Raymond reviews the vendor's; he evaluates and chooses vendors himself.
// Each stage: `what` is one sentence in the first person; `examples` are two or three real pieces of work.
export interface Stage {
  stage: string;
  what: string;
  examples: string[];
}

export const stages: Stage[] = [
  {
    stage: 'Requirements and design',
    what: 'I evaluate and choose vendors, review their functional and technical designs against the business requirements, and check the impact on other systems before anything is built.',
    examples: [
      'Evaluated platforms and vendors for moving a direct-to-consumer store off SAP Commerce Cloud',
      'Impact checks on system dependencies, API mappings, performance and security',
    ],
  },
  {
    stage: 'Build and configure',
    what: 'I configure platforms myself and connect them through APIs, working alongside vendor teams.',
    examples: [
      'Moved the store to Shopline with its UI/UX and integrations redesigned, cutting running costs by more than half',
      'Helped take Salesforce Service Cloud and Marketing Cloud live, then configured it and wrote SOQL for custom reports',
      'Reviewed payment gateway integrations against PCI DSS',
    ],
  },
  {
    stage: 'Test and release',
    what: 'I make sure every change is checked and approved before it ships.',
    examples: [
      'Set up GitLab with approval-gated CI/CD and security scans for Salesforce and Business Central',
      'Every change linked to its request in Jira Service Management',
      'User acceptance testing with the business before each release',
    ],
  },
  {
    stage: 'Secure',
    what: 'I find and fix vulnerabilities and keep platforms compliant.',
    examples: [
      'Regular application and platform scans of Salesforce and the websites my team looks after',
      'Vulnerability incidents handled with vendors and teams until each is fixed',
      'WAF, SSL and DNS in line with PDPA, with legal and audit teams on compliance gaps',
    ],
  },
  {
    stage: 'Run and improve',
    what: 'I keep systems running and measurable after launch, handle fixes, enhancements and change requests, and hold vendors to their service levels.',
    examples: [
      'Set up Jira Service Management end to end: spaces, workflows and automation, then onboarded and trained agents and users',
      'One GA4 and Google Tag Manager tracking standard across regional sites',
      'Brand sites on AEM, Sitecore, Drupal, WordPress and Salesforce Experience Cloud',
    ],
  },
];
