import { useMemo, useState } from 'react';
import SEO from '../components/layout/SEO.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import BlogCard from '../components/cards/BlogCard.jsx';
import { notes } from '../data/notes.js';
import styles from './Notes.module.css';

const ALL = 'All';

export default function Notes() {
  const categories = useMemo(() => {
    const set = new Set(notes.map((note) => note.category));
    return [ALL, ...Array.from(set).sort()];
  }, []);

  const [activeCategory, setActiveCategory] = useState(ALL);

  const filteredNotes = useMemo(() => {
    const sorted = [...notes].sort((a, b) => new Date(b.date) - new Date(a.date));
    return activeCategory === ALL ? sorted : sorted.filter((note) => note.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <SEO
        title="Notes"
        description="Notes on UX content strategy, travel, food, and home projects — Patricia's occasional writing."
      />

      <section className={`${styles.header} container`}>
        <SectionHeading title="Notes" description="Occasional writing — some UX, some not." />
      </section>

      <section className={`${styles.filters} container`} aria-label="Filter notes by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={
              category === activeCategory ? `${styles.filterButton} ${styles.filterActive}` : styles.filterButton
            }
            aria-pressed={category === activeCategory}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </section>

      <section className={`${styles.grid} container`}>
        {filteredNotes.map((note) => (
          <BlogCard key={note.slug} note={note} />
        ))}
      </section>
    </>
  );
}
