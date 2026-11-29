// Enterprise work, one card per area of expertise. No employer names, no dates, no counts of users,
// countries or markets, nothing about managing people. Figures only when broad and true as they stand
// ("more than half"), never an exact percentage. Leave out older work when newer work shows the same skill.
// Facts to keep straight: Raymond reviews vendors' designs (he does not write them) and evaluates and
// chooses vendors; he helped with the Salesforce go-live (Service, Marketing and Experience Cloud) and works
// through fixes with the vendor and team, handling some himself; he plans security scans that vendors and
// internal teams run, and the responsible vendor fixes the findings with him (he neither runs scans nor fixes alone).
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
      'Helped take Salesforce Service, Marketing and Experience Cloud live',
      'CMS sites on AEM, Sitecore, Drupal and WordPress',
    ],
  },
  {
    category: 'ITSM · DevOps',
    title: 'From request to release',
    lead: 'I set up how changes are requested, built and released.',
    points: [
      'Set up Jira Service Management end to end, so users, agents and vendors raise issues, change and service requests in one place',
      'A central GitLab so we own the source code of systems such as Salesforce and Business Central, with CI/CD, review and approval flows, and commits linked to Jira tickets',
      'Bug fixes, enhancements and change requests across our systems, worked through with vendors and the team, some handled myself',
    ],
  },
  {
    category: 'Security',
    title: 'Finding and fixing vulnerabilities',
    lead: 'I plan the security scans that vendors and internal teams run, then work with the responsible vendor to fix what they find.',
    points: [
      'Application and platform scans of the business applications and websites my team looks after',
      'PDPA compliance, working with legal and audit teams to close gaps',
    ],
  },
  {
    category: 'Analytics',
    title: 'One way to measure every site',
    lead: 'I defined one tracking standard for every regional site and implemented it.',
    points: [
      'Built with GA4, Google Tag Manager, Microsoft Clarity and Google Search Console',
      'Results can be compared across markets',
    ],
  },
];
