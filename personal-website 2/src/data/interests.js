// ---------------------------------------------------------------------------
// INTERESTS
// Powers both the "Beyond Work" section on Home (a subset) and the full
// For Fun page (all of them). This is an ARRAY, so adding or removing a
// category is just adding or removing one object below — no layout changes.
//
// Fields:
//   id, label, description, icon (emoji, optional), images (array of {src, alt})
// ---------------------------------------------------------------------------

export const interests = [
  {
    id: 'home-vintage',
    label: 'Home & Vintage Interiors',
    icon: '🪑',
    description:
      "I'm always chasing that 'collected over decades' look — vintage furniture, mismatched brass, and rooms that feel lived-in rather than staged.",
    images: [
      { src: '/images/fun/home-vintage-01.svg', alt: 'A vintage-styled living room corner with mismatched furniture and warm lighting' },
      { src: '/images/fun/home-vintage-02.svg', alt: 'A thrifted brass lamp on a wooden side table' },
    ],
  },
  {
    id: 'diy-projects',
    label: 'DIY Projects',
    icon: '🔨',
    description:
      "Currently reupholstering a thrift-store chair. Previously: a very ambitious built-in bookshelf that took twice as long as planned.",
    images: [
      { src: '/images/fun/diy-01.svg', alt: 'A half-finished DIY reupholstery project on a wooden chair frame' },
    ],
  },
  {
    id: 'gardening',
    label: 'Gardening',
    icon: '🌿',
    description:
      "Mostly herbs and whatever survives my travel schedule. I've made peace with the fact that I will always have one dramatically overwatered plant.",
    images: [
      { src: '/images/fun/gardening-01.svg', alt: 'Potted herbs and small plants on a sunny windowsill' },
    ],
  },
  {
    id: 'thrifting',
    label: 'Thrifting',
    icon: '🛍️',
    description:
      "Estate sales, flea markets, the occasional curbside find. I have a running list of things I'm 'always looking for' and it never gets shorter.",
    images: [
      { src: '/images/fun/thrifting-01.svg', alt: 'A collection of vintage ceramics and glassware found while thrifting' },
    ],
  },
  {
    id: 'food-baking',
    label: 'Food, Baking & Coffee',
    icon: '☕',
    description:
      "Sourdough, a strong opinion about pour-over ratios, and a running list of restaurants I'm trying to get to before the year ends.",
    images: [
      { src: '/images/fun/food-01.svg', alt: 'A loaf of home-baked sourdough bread cooling on a wire rack' },
      { src: '/images/fun/food-02.svg', alt: 'A cup of pour-over coffee on a kitchen counter' },
    ],
  },
  {
    id: 'creative',
    label: 'Creative: Art, Photography & Design',
    icon: '🎨',
    description:
      "Film photography on weekends, sketchbooks I don't finish, and an ongoing appreciation for good typography wherever I find it.",
    images: [
      { src: '/images/fun/creative-01.svg', alt: 'A film camera resting on a table next to a sketchbook' },
    ],
  },
  {
    id: 'life',
    label: 'Life: Travel, Family & Hosting',
    icon: '✈️',
    description:
      "Big family dinners, weekend guests, and a travel list that's more about slow mornings in a new city than checking off landmarks.",
    images: [
      { src: '/images/fun/life-01.svg', alt: 'A table set for a dinner party with friends and family' },
      { src: '/images/fun/life-02.svg', alt: 'A suitcase packed for a weekend trip' },
    ],
  },
  {
    id: 'movement',
    label: 'Movement: Yoga & Surfing',
    icon: '🌊',
    description:
      "A daily-ish yoga practice, and surfing whenever I can get to the coast — I'm not fast, but I'm consistent.",
    images: [
      { src: '/images/fun/movement-01.svg', alt: 'A yoga mat rolled out in a sunlit room' },
      { src: '/images/fun/movement-02.svg', alt: 'A surfboard resting against a beach fence' },
    ],
  },
];
