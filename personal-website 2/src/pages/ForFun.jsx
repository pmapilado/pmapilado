import SEO from '../components/layout/SEO.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import PhotoGrid from '../components/ui/PhotoGrid.jsx';
import { interests } from '../data/interests.js';
import styles from './ForFun.module.css';

export default function ForFun() {
  return (
    <>
      <SEO
        title="For Fun"
        description="Yoga, vintage home design, gardening, thrifting, baking, and everything else Patricia loves outside of work."
      />

      <section className={`${styles.header} container`}>
        <SectionHeading
          eyebrow="For Fun"
          title="Everything I'd talk about at a dinner party"
          description="Currently somewhere between a content audit and a new baking project."
          tone="personal"
        />
      </section>

      {interests.map((interest, index) => (
        <section
          key={interest.id}
          className={`${styles.category} ${index % 2 === 1 ? styles.categoryAlt : ''}`}
        >
          <div className="container">
            <div className={styles.categoryHeader}>
              {interest.icon && <span className={styles.icon} aria-hidden="true">{interest.icon}</span>}
              <div>
                <h2 className={styles.categoryTitle}>{interest.label}</h2>
                <p className={styles.categoryDescription}>{interest.description}</p>
              </div>
            </div>
            <PhotoGrid images={interest.images} tone="personal" />
          </div>
        </section>
      ))}
    </>
  );
}
