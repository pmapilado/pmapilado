// ---------------------------------------------------------------------------
// WORK / CASE STUDIES
// Each object below is one project. All client names are explicitly marked
// "(illustrative)" — replace with real client names/details when ready, or
// duplicate the shape of an object below to add a new project.
//
// Fields:
//   id, slug        - slug is used in the /work/:slug route, keep it kebab-case
//   title           - project title
//   client          - client name (mark illustrative placeholders clearly)
//   year            - string, e.g. "2023"
//   role            - Patricia's role on the project
//   category        - array of strings, used for filtering on the Work page
//   summary         - one or two sentence teaser, shown on ProjectCard
//   challenge       - the problem, in a paragraph or two
//   approach        - how the work was approached
//   process         - array of strings, each a step/phase in the process
//   deliverables    - array of strings
//   results         - outcomes/impact, a paragraph
//   skills          - array of strings (should map loosely to resume.js skills)
//   images          - array of { src, alt }
//   links           - array of { label, url } (external links, optional)
//   featured        - boolean, featured projects show on the Home page
// ---------------------------------------------------------------------------

export const workProjects = [
  {
    id: 'proj-1',
    slug: 'state-university-system-navigation',
    title: 'Rebuilding Navigation for a Ten-Campus University System',
    client: 'State University System (illustrative)',
    year: '2022',
    role: 'Lead UX Content Strategist',
    category: ['Information Architecture', 'Content Strategy', 'UX'],
    summary:
      "Redesigned the global navigation and content taxonomy for a ten-campus university system whose prospective students couldn't find application deadlines, program pages, or financial aid information.",
    challenge:
      "The university system's website had grown campus-by-campus for over a decade, with each school maintaining its own navigation labels, page templates, and content ownership. Prospective students bounced between inconsistent menus, duplicate program pages, and dead-end PDFs. Internal stakeholders each believed their content deserved top-level navigation placement, which had ballooned the primary nav to 14 items.",
    approach:
      "I led a system-wide content and IA audit before touching a single wireframe, working with a small research team to understand both what existed and how real users tried (and failed) to navigate it. From there, we built a shared taxonomy that could flex across all ten campuses without forcing every school into an identical template.",
    process: [
      'Conducted a full content audit across 1,400+ pages spanning all ten campuses, categorizing each page by purpose, owner, and performance.',
      'Ran open and closed card sorting sessions with prospective students, current students, and staff to surface a shared mental model for navigation.',
      'Facilitated tree testing on three candidate IA structures to validate findability of top user tasks (deadlines, program info, cost, application status).',
      'Built a unified taxonomy and metadata model that let each campus keep its identity while sharing a consistent backbone.',
      'Partnered with stakeholders across all ten campuses to align on a governance model for who owns what going forward.',
    ],
    deliverables: [
      'System-wide content audit and inventory',
      'Card sort and tree test research reports',
      'Unified site taxonomy and metadata model',
      'New global navigation IA (validated via tree testing)',
      'Content governance and ownership model',
    ],
    results:
      "Task success rates for the top five prospective-student tasks improved by 34% in post-launch tree testing. Support tickets related to 'can't find X' dropped noticeably in the following semester, and three of the ten campuses adopted the shared taxonomy as their permanent content model within a year.",
    skills: [
      'Information Architecture',
      'Taxonomy',
      'Card Sorting',
      'Tree Testing',
      'Content Audits',
      'Content Strategy',
      'Digital Governance',
    ],
    images: [
      { src: '/images/work/project-1-hero.svg', alt: 'Navigation wireframes and taxonomy map for the State University System redesign' },
      { src: '/images/work/project-1-01.svg', alt: 'Card sorting session results grouped into a new navigation taxonomy' },
      { src: '/images/work/project-1-02.svg', alt: 'Before and after comparison of the ten-campus global navigation menu' },
    ],
    links: [],
    featured: true,
  },
  {
    id: 'proj-2',
    slug: 'regional-health-network-content-audit',
    title: 'A Content Audit and Governance Model for a Regional Health Network',
    client: 'Regional Health Network (illustrative)',
    year: '2023',
    role: 'UX Content Strategist',
    category: ['Content Strategy', 'Content Design', 'Digital Governance'],
    summary:
      "Led a full content audit and built a sustainable governance model for a healthcare network's patient-facing site, where outdated provider bios and conflicting care instructions had become a patient-safety concern.",
    challenge:
      "Across 30+ clinics and specialty departments, the health network's website had accumulated years of content with no single owner. Provider bios listed doctors who'd left the practice, pre-visit instructions contradicted what patients heard on the phone, and plain-language readability was inconsistent — some pages were written at a graduate reading level for a general patient audience.",
    approach:
      "Because the stakes here were higher than a typical refresh — inaccurate medical content is a real risk — I prioritized a rigorous audit and a governance structure that would outlast the project, rather than a one-time content cleanup.",
    process: [
      'Audited every patient-facing page for accuracy, ownership, last-updated date, and plain-language readability score.',
      'Interviewed clinical staff, patient services, and marketing to map out who actually knew the right answer for each content area.',
      'Rewrote high-traffic pre-visit and post-visit instructions in plain language, validated with patient usability testing.',
      'Designed a content governance workflow with clear owners, review cadences, and an escalation path for clinical accuracy questions.',
      'Trained department content owners on the new workflow and plain-language content standards.',
    ],
    deliverables: [
      'Full content audit (accuracy, ownership, readability)',
      'Plain-language content style guide',
      'Rewritten pre-visit and post-visit instruction templates',
      'Content governance workflow and RACI model',
      'Department owner training sessions',
    ],
    results:
      "Post-launch usability testing showed patient comprehension of pre-visit instructions improve substantially, and the network reduced average page reading level from a graduate level to a plain-language target. The governance model gave every department a clear owner and review cadence for the first time.",
    skills: [
      'Content Audits',
      'Content Strategy',
      'Digital Governance',
      'UX Content',
      'Usability Testing',
      'Web Administration',
    ],
    images: [
      { src: '/images/work/project-2-hero.svg', alt: 'Content audit spreadsheet and governance workflow diagram for a regional health network' },
      { src: '/images/work/project-2-01.svg', alt: 'Before and after comparison of plain-language pre-visit instructions' },
    ],
    links: [],
    featured: true,
  },
  {
    id: 'proj-3',
    slug: 'state-benefits-portal-ia',
    title: 'Making a State Benefits Portal Findable and Accessible',
    client: 'State Health & Human Services Department (illustrative)',
    year: '2021',
    role: 'UX Content Strategist & SEO Lead',
    category: ['SEO', 'Information Architecture', 'UX', 'Content Design'],
    summary:
      "Improved findability and accessibility of a state benefits portal serving residents applying for financial assistance — many of whom were arriving from search with an urgent need and limited patience for jargon.",
    challenge:
      "Search Console data showed residents were landing on outdated benefits pages, bouncing quickly, or calling the support line for answers that were technically on the site — just buried under bureaucratic language and a confusing menu structure. Organic search traffic to key benefits pages had also been declining year over year.",
    approach:
      "I paired technical and content SEO work with plain-language content design, treating findability and comprehension as one connected problem rather than two separate projects.",
    process: [
      'Audited technical SEO health (crawlability, metadata, page speed, structured data) using Screaming Frog and Google Search Console.',
      'Analyzed top search queries and landing pages in Ahrefs and Moz to identify content gaps and mismatched intent.',
      'Restructured the benefits section IA around resident tasks ("apply for," "check status of," "renew") instead of internal department names.',
      'Rewrote core benefits pages in plain language aligned to USWDS content patterns, in partnership with an accessibility review.',
      'Implemented structured data and metadata improvements, then monitored organic performance post-launch.',
    ],
    deliverables: [
      'Technical SEO audit and remediation plan',
      'Search query and content gap analysis',
      'Task-based information architecture for the benefits section',
      'Plain-language page rewrites aligned to USWDS patterns',
      'Structured data and metadata implementation',
    ],
    results:
      "Organic traffic to core benefits pages grew year over year following launch, and average time-to-find (measured via task-based usability testing) dropped significantly. Support call volume for 'how do I apply' style questions also declined.",
    skills: [
      'SEO',
      'Information Architecture',
      'Content Design',
      'Analytics',
      'Usability Testing',
      'UX',
    ],
    images: [
      { src: '/images/work/project-3-hero.svg', alt: 'Search analytics dashboard and task-based information architecture for a state benefits portal' },
      { src: '/images/work/project-3-01.svg', alt: 'Redesigned benefits portal navigation organized around resident tasks' },
    ],
    links: [
      { label: 'USWDS (design system referenced in this project)', url: 'https://designsystem.digital.gov/' },
    ],
    featured: true,
  },
];
