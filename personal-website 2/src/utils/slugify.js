// Small helper for turning a title into a kebab-case slug. Data files store
// slugs directly, so this is mostly useful if you're adding new content and
// want a consistent slug rather than typing one by hand.
export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-');
}
