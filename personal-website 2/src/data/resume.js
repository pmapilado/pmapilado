// ---------------------------------------------------------------------------
// RESUME
// experience  - array of jobs, most recent first
// skills      - object keyed by category label -> array of skill strings
// tools       - flat array of tool/platform names
// resumePdfPath - path to the downloadable PDF (see public/resume/README.txt)
// ---------------------------------------------------------------------------

export const experience = [
  {
    id: 'exp-1',
    company: 'Risepoint',
    role: 'Digital Content Strategy Specialist',
    location: 'Dallas, TX',
    dates: 'June 2025 — Present',
    description:
      'Lead content strategy across a portfolio of 15+ university partner websites, from content outlines through UX collaboration and template optimization.',
    accomplishments: [
      "Develop and implement content strategies and detailed outlines for 15+ university websites, aligning each site's structure, tone, and messaging with institutional goals, audience intent, and business objectives.",
      'Direct copy development by guiding writers on brand voice, key differentiators, and program strengths — resulting in more consistent messaging and measurable gains in content engagement and lead quality.',
      'Partner with UX designers to align imagery, layout, and storytelling with university demographics and campaign goals, improving UX metrics and conversion performance across partner sites.',
      'Collaborate with the Content Administration Team to design and refine optimized website templates informed by testing and performance insights.',
    ],
  },
  {
    id: 'exp-2',
    company: 'IQ Solutions',
    role: 'Content Strategist',
    location: 'North Bethesda, MD',
    dates: 'August 2022 — March 2025',
    description:
      'Led large-scale content strategy and audit work for federal government websites, pairing IA and SEO with accessibility-aligned UX collaboration.',
    accomplishments: [
      'Led large-scale content audits (1,000+ pages) for federal websites, performing ROT analyses to determine page archival, revision, and migration plans.',
      'Partnered with UX designers and developers to define page layouts, content architecture, and functional user flows, aligning with accessibility and technical guidelines.',
      'Delivered keyword research and competitive analyses to guide optimized content strategies for registration and informational web experiences.',
      'Participated in agile workflows using JIRA and collaborated closely with internal and client stakeholders to refine project requirements and sprint objectives.',
    ],
  },
  {
    id: 'exp-3',
    company: 'ICF International',
    role: 'Digital Web Specialist',
    location: 'Fairfax, VA',
    dates: 'September 2021 — August 2022',
    description:
      'Managed Drupal 9 website updates for federal program sites, coordinating across editorial, accessibility, and development teams.',
    accomplishments: [
      'Updated Drupal 9 websites supporting federal programs using agile project tools (JIRA, Confluence), coordinating cross-team requests and priorities.',
      'Worked with editorial, 508 compliance, and development teams to ensure ADA-compliant, user-centered design updates were successfully deployed.',
    ],
  },
  {
    id: 'exp-4',
    company: 'Johns Hopkins Health System — Marketing & Communications',
    role: 'Web Content Coordinator',
    location: 'Baltimore, MD',
    dates: 'November 2019 — September 2021',
    description:
      'Managed web content and digital experiences across major hospital departments using Sitecore CMS, bridging marketing, development, and graphics teams.',
    accomplishments: [
      'Managed and updated web pages and digital experiences using Sitecore CMS and SiteExecutive across major hospital departments, ensuring consistent UX and accessibility.',
      'Built functional prototypes for new pages and workflows, supporting technical teams and stakeholders through implementation and testing.',
      'Acted as liaison between marketing, development, and graphics teams to coordinate page mockups, information architecture, and performance-focused UX flows.',
      'Resolved unexpected Sitecore behaviors and layout issues, supporting both content teams and technical deployment staff.',
      'Used SEO tools (Conductor, Google Analytics) to optimize patient-focused pages and drive targeted user engagement across service lines.',
    ],
  },
];

// Education — rendered on the Resume page below Experience. Add or remove
// entries the same way as experience above.
export const education = [
  {
    id: 'edu-1',
    school: 'University of California, Riverside',
    credential: 'Bachelor of Arts, Public Policy',
  },
];

// Skills grouped by category. Add or remove a skill by editing the arrays;
// add or remove a whole category by editing the object keys.
export const skillCategories = {
  Strategy: ['Content Strategy', 'Digital Strategy', 'Stakeholder Facilitation'],
  'Content Strategy': ['Content Modeling', 'Editorial Standards', 'Plain Language Writing'],
  'UX Content': ['UX Writing', 'Content Design', 'Microcopy'],
  'Information Architecture': ['Navigation Design', 'Sitemapping', 'Metadata Modeling'],
  Taxonomy: ['Controlled Vocabularies', 'Faceted Classification'],
  Digital: ['Digital Governance', 'Web Administration', 'CMS Migration'],
  SEO: ['Technical SEO', 'On-Page SEO', 'Keyword Research'],
  Analytics: ['Google Analytics', 'Search Console Reporting', 'Content Performance Analysis'],
  'Web Administration': ['Drupal Site Management', 'Publishing Workflows', 'Access & Permissions'],
  'Digital Governance': ['Content Ownership Models', 'Editorial Review Cadences', 'Style Guides'],
  UX: ['User Research', 'Persona Development', 'Journey Mapping'],
  'Card Sorting': ['Open Card Sorts', 'Closed Card Sorts', 'Hybrid Card Sorts'],
  'Tree Testing': ['Findability Testing', 'IA Validation'],
  'Usability Testing': ['Moderated Testing', 'Unmoderated Testing', 'Accessibility Testing'],
  'Content Audits': ['Inventory & Audit', 'Readability Analysis', 'Content Gap Analysis'],
};

export const tools = [
  'Ahrefs',
  'Moz',
  'Semrush',
  'Conductor',
  'Screaming Frog',
  'Optimal Workshop',
  'Drupal 8/9/10',
  'Sitecore',
  'SiteExecutive',
  'WordPress',
  'USWDS',
  'Google Search Console',
  'Google Analytics 4',
  'Looker Studio',
  'Search.gov',
  'Figma',
  'Adobe Creative Suite',
  'Salesforce',
  'MailChimp',
  'Adobe Workfront',
  'JIRA',
  'Confluence',
  'Smartsheet',
  'SharePoint',
  'Microsoft Teams',
  'Slack',
  'CommonLook (508 compliance)',
  'GitHub',
];

export const resumePdfPath = '/resume/Patricia-Apilado-Resume.pdf';
