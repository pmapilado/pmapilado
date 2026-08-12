import { useMemo, useState } from 'react';
import SEO from '../components/layout/SEO.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import ProjectCard from '../components/cards/ProjectCard.jsx';
import { workProjects } from '../data/work.js';
import styles from './Work.module.css';

const ALL = 'All';

export default function Work() {
  const categories = useMemo(() => {
    const set = new Set();
    workProjects.forEach((project) => project.category.forEach((cat) => set.add(cat)));
    return [ALL, ...Array.from(set).sort()];
  }, []);

  const [activeCategory, setActiveCategory] = useState(ALL);

  const filteredProjects =
    activeCategory === ALL
      ? workProjects
      : workProjects.filter((project) => project.category.includes(activeCategory));

  return (
    <>
      <SEO
        title="Work"
        description="Case studies in UX content strategy, information architecture, SEO, and digital governance across higher education, healthcare, and government."
      />

      <section className={`${styles.header} container`}>
        <SectionHeading title="Work" description="Selected case studies — filter by category below." />
      </section>

      <section className={`${styles.filters} container`} aria-label="Filter projects by category">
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
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
        {filteredProjects.length === 0 && (
          <p className={styles.empty}>No projects in this category yet.</p>
        )}
      </section>
    </>
  );
}
