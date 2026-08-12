// ---------------------------------------------------------------------------
// PROFILE
// The core "about Patricia" content used across Home, About, Resume, and
// Contact. Edit freely — nothing here requires touching component code.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Patricia Apilado',
  title: 'UX Content Strategist',
  altTitles: ['Digital Content Strategist', 'Content & UX Strategist'],

  // Short, punchy line used in the hero.
  heroTagline:
    'I make complicated institutions easier to understand, use, and find.',

  // A slightly longer supporting line under the hero tagline.
  heroSubtext:
    "UX content strategy, information architecture, and digital governance for higher ed, healthcare, government, and financial services — plus a full life outside of the office.",

  // Bio paragraphs — used on About and reused (first paragraph only) on Home.
  bioParagraphs: [
    "I'm a UX content strategist who's spent over a decade helping large, complicated organizations say what they mean — and helping people actually find it. I've worked across higher education, healthcare, government, and financial services, which means I've untangled a lot of navigation menus, rewritten a lot of confusing policy language into plain English, and sat through more content audits than most people will in a lifetime.",
    "My work lives at the intersection of content strategy, information architecture, and UX research. I care about the whole system: the taxonomy underneath the page, the governance model that keeps content from rotting six months after launch, the SEO that gets it found, and the words themselves. I'm equally comfortable running a card sort with real users and defending a content model to a room of stakeholders who'd rather not change anything.",
    "Outside of work, I'm usually doing something with my hands — reupholstering a thrifted chair, testing a new sourdough recipe, or repotting something that's outgrown its container. I like old houses, good coffee, and a well-organized junk drawer almost as much as I like a well-organized sitemap.",
  ],

  // Shorter "outside of work" narrative for About page's second section.
  outsideWorkParagraphs: [
    "If I'm not at my desk, I'm probably at a flea market, in the garden, or elbow-deep in a DIY project that started as 'just a quick refresh.' I'm drawn to vintage and mid-century home design — the kind of rooms that look collected over decades, not bought in one Saturday trip.",
    "I also spend a lot of time in the kitchen (mostly baking, occasionally successfully), on a yoga mat, or trying to convince friends and family to come stay for the weekend so I have an excuse to cook for a crowd. Some summers I make it out to surf; every year I mean to make it out more.",
  ],

  email: 'pmapilado@gmail.com',
  // TODO: double-check this is your real LinkedIn URL — update if not.
  linkedin: 'https://www.linkedin.com/in/pmapilado',
  github: 'https://github.com/pmapilado',
  location: 'Germantown, MD',

  headshot: {
    src: '/images/profile/headshot.svg',
    alt: 'Portrait of Patricia Apilado, UX Content Strategist',
  },

  // Used for the "What I Do" section on Home — kept short and scannable.
  whatIDo: [
    {
      title: 'Content Strategy',
      description:
        'Content models, editorial standards, and governance plans that keep large sites coherent long after launch.',
    },
    {
      title: 'Information Architecture',
      description:
        'Taxonomies, navigation systems, and card sorting / tree testing that help people find what they came for.',
    },
    {
      title: 'UX Research & Content Audits',
      description:
        'Usability testing, content audits, and stakeholder interviews that ground decisions in real evidence.',
    },
    {
      title: 'SEO & Digital Governance',
      description:
        'Technical and on-page SEO paired with the workflows and ownership models that keep content healthy.',
    },
  ],
};
