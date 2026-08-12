import SEO from '../components/layout/SEO.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Button from '../components/ui/Button.jsx';
import Tag from '../components/ui/Tag.jsx';
import ExperienceCard from '../components/cards/ExperienceCard.jsx';
import { experience, education, skillCategories, tools, resumePdfPath } from '../data/resume.js';
import styles from './Resume.module.css';

export default function Resume() {
  return (
    <>
      <SEO
        title="Resume"
        description="Patricia Apilado's professional experience, skills, and tools in UX content strategy, information architecture, and SEO."
      />

      <section className={`${styles.header} container`}>
        <div>
          <SectionHeading title="Resume" description="Experience, skills, and the tools I use to get the job done." />
        </div>
        <Button href={resumePdfPath}>Download Resume (PDF)</Button>
      </section>

      <section className={`${styles.section} container`}>
        <h2 className={styles.sectionTitle}>Experience</h2>
        {experience.map((job) => (
          <ExperienceCard key={job.id} job={job} />
        ))}
      </section>

      {education?.length > 0 && (
        <section className={`${styles.section} container`}>
          <h2 className={styles.sectionTitle}>Education</h2>
          {education.map((item) => (
            <p key={item.id} className={styles.description}>
              <strong>{item.school}</strong> — {item.credential}
            </p>
          ))}
        </section>
      )}

      <section className={`${styles.section} container`}>
        <h2 className={styles.sectionTitle}>Skills</h2>
        <div className={styles.skillsGrid}>
          {Object.entries(skillCategories).map(([category, skills]) => (
            <div key={category} className={styles.skillCategory}>
              <h3 className={styles.skillCategoryTitle}>{category}</h3>
              <ul className={styles.skillTags}>
                {skills.map((skill) => (
                  <li key={skill}>
                    <Tag>{skill}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <h2 className={styles.sectionTitle}>Tools</h2>
        <ul className={styles.toolsList}>
          {tools.map((tool) => (
            <li key={tool}>
              <Tag tone="personal-2">{tool}</Tag>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.footerCta} container`}>
        <Button href={resumePdfPath}>Download Resume (PDF)</Button>
      </section>
    </>
  );
}
