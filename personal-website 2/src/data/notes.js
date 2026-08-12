// ---------------------------------------------------------------------------
// NOTES (blog posts)
// Add a new post by adding a new object to this array. `content` is an array
// of paragraph strings — each string becomes one <p> in NoteDetail. Simple
// markdown-like emphasis (*italic*, **bold**) is NOT auto-rendered; keep
// paragraphs as plain text for now, or extend NoteDetail if you want more.
// ---------------------------------------------------------------------------

export const notes = [
  {
    slug: 'content-audits-are-not-busywork',
    title: "Content Audits Aren't Busywork — They're the Whole Job",
    date: '2024-03-04',
    category: 'UX & Content',
    coverImage: {
      src: '/images/blog/audit-cover.svg',
      alt: 'A spreadsheet-style illustration representing a content audit',
    },
    excerpt:
      "Every content strategy project I've ever loved started with an unglamorous audit. Here's why I stopped treating that phase as a formality.",
    content: [
      "Every content strategy project I've ever been proud of started the same unglamorous way: a spreadsheet, a crawler, and a few hundred (or thousand) rows of pages nobody had looked at critically in years.",
      "It's tempting to treat the audit as a formality — something to get through quickly so you can get to the 'real' work of redesigning navigation or writing new pages. I used to think that too. But the audit is where you find out what's actually true about a site, as opposed to what stakeholders believe is true.",
      "On more than one project, the audit surfaced pages that hadn't been updated since a platform migration three CMS versions ago, content owned by someone who'd left the organization years prior, or entire sections that got zero organic traffic despite being someone's pet project. None of that shows up in a stakeholder interview. It shows up when you actually look.",
      "My rule now: no IA work, no new templates, no content model until the audit is done. It's slower up front and it saves months later.",
    ],
    tags: ['Content Strategy', 'Content Audits', 'UX'],
  },
  {
    slug: 'slow-travel-notes-from-a-long-weekend',
    title: 'Notes on Slow Travel from a Long Weekend Away',
    date: '2024-06-18',
    category: 'Travel',
    coverImage: {
      src: '/images/blog/travel-cover.svg',
      alt: 'An illustration representing a slow weekend trip',
    },
    excerpt:
      "I used to plan trips like itineraries to optimize. Lately I've been trying something slower — and enjoying travel a lot more.",
    content: [
      "I used to plan trips the way I'd plan a project sprint: maximum sights per day, a spreadsheet of restaurant reservations, a route optimized down to the minute. It was efficient. It was also exhausting.",
      "On a recent long weekend, I tried something different — one neighborhood a day, no reservations past dinner, and a lot of sitting in cafes doing absolutely nothing productive. I got 'less done' by any measure I used to track, and it was one of the best trips I've taken in years.",
      "I don't think I'll ever fully give up the spreadsheet — old habits — but I'm learning to leave more blank space in it on purpose.",
    ],
    tags: ['Travel', 'Life'],
  },
  {
    slug: 'sourdough-discard-is-not-a-problem-to-solve',
    title: "Sourdough Discard Isn't a Problem to Solve, It's a Standing Invitation",
    date: '2024-08-02',
    category: 'Food & Home',
    coverImage: {
      src: '/images/blog/sourdough-cover.svg',
      alt: 'An illustration representing sourdough baking',
    },
    excerpt:
      "A running log of what I've made with discard so far this month, and the crackers recipe that finally stuck.",
    content: [
      "Every sourdough starter guide treats discard like a problem to solve — a guilty byproduct you're supposed to feel bad about composting. I've decided to treat it as a standing invitation instead.",
      "This month alone it's become crackers (twice), a very flat but very tasty flatbread, and one slightly ambitious attempt at discard waffles that I'd call 'edible, needs work.'",
      "The crackers are the keeper: discard, a little olive oil, flaky salt, rolled thin and baked until they snap. No recipe card needed after the second batch — just texture and instinct, which is more than I can say for most of my kitchen experiments.",
    ],
    tags: ['Food', 'Baking', 'Home'],
  },
];
