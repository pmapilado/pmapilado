import SEO from '../components/layout/SEO.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import PhotoGrid from '../components/ui/PhotoGrid.jsx';
import { profile } from '../data/profile.js';
import { interests } from '../data/interests.js';
import styles from './About.module.css';

export default function About() {
  // Pull a handful of images across interest categories for a mixed photo grid.
  const photoGridImages = interests.flatMap((interest) => interest.images).slice(0, 8);

  return (
    <>
      <SEO
        title="About"
        description="Get to know Patricia Apilado — her professional background in UX content strategy and her life outside of work."
      />

      <section className={`${styles.intro} container`}>
        <img
          src={profile.headshot.src}
          alt={profile.headshot.alt}
          loading="lazy"
          width="320"
          height="320"
          className={styles.headshot}
        />
        <div>
          <h1 className={styles.title}>About Patricia</h1>
          <p className={styles.subtitle}>{profile.title}</p>
        </div>
      </section>

      <section className={`${styles.section} container-narrow`}>
        <SectionHeading eyebrow="Professionally" title="The work" />
        {profile.bioParagraphs.map((paragraph, index) => (
          <p key={index} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}
      </section>

      <section className={`${styles.section} ${styles.outsideSection}`}>
        <div className="container-narrow">
          <SectionHeading eyebrow="Outside of Work" title="The rest of it" tone="personal" />
          {profile.outsideWorkParagraphs.map((paragraph, index) => (
            <p key={index} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <SectionHeading title="A little bit of everything" tone="personal" />
        <PhotoGrid images={photoGridImages} tone="personal" />
      </section>
    </>
  );
}
