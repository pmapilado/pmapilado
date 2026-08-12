import SEO from '../components/layout/SEO.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Button from '../components/ui/Button.jsx';
import Tag from '../components/ui/Tag.jsx';
import ProjectCard from '../components/cards/ProjectCard.jsx';
import InterestCard from '../components/cards/InterestCard.jsx';
import { profile } from '../data/profile.js';
import { workProjects } from '../data/work.js';
import { interests } from '../data/interests.js';
import { currently } from '../data/currently.js';
import styles from './Home.module.css';

export default function Home() {
  const featuredProjects = workProjects.filter((project) => project.featured);
  const beyondWorkInterests = interests.slice(0, 4);

  return (
    <>
      <SEO
        title="Home"
        description={profile.heroSubtext}
      />

      {/* Hero */}
      <section className={`${styles.hero} container`}>
        <p className={styles.heroEyebrow}>{profile.title}</p>
        <h1 className={styles.heroTitle}>{profile.heroTagline}</h1>
        <p className={styles.heroSubtext}>{profile.heroSubtext}</p>
        <div className={styles.heroActions}>
          <Button to="/work">See the work</Button>
          <Button to="/contact" variant="secondary">
            Get in touch
          </Button>
        </div>
      </section>

      {/* 01 — What I Do */}
      <section className={`${styles.section} container`}>
        <SectionHeading eyebrow="01 — What I Do" title="The short version" />
        <div className={styles.whatIDoGrid}>
          {profile.whatIDo.map((item) => (
            <div key={item.title} className={styles.whatIDoItem}>
              <h3 className={styles.whatIDoTitle}>{item.title}</h3>
              <p className={styles.whatIDoDescription}>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Selected Work */}
      <section className={`${styles.section} container`}>
        <SectionHeading
          eyebrow="02 — Selected Work"
          title="A few projects I'm proud of"
          description="Case studies from higher education, healthcare, and government/financial services — client names marked illustrative are placeholders."
        />
        <div className={styles.projectGrid}>
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className={styles.sectionCta}>
          <Button to="/work" variant="ghost">
            View all work →
          </Button>
        </div>
      </section>

      {/* 03 — Beyond Work (visually distinct, warmer, playful) */}
      <section className={`${styles.beyondWork}`}>
        <div className="container">
          <SectionHeading
            eyebrow="03 — Beyond Work"
            title="Life outside the spreadsheet"
            description="Things I make when I'm not reorganizing someone's information architecture."
            tone="personal"
          />
          <div className={styles.interestGrid}>
            {beyondWorkInterests.map((interest) => (
              <InterestCard key={interest.id} interest={interest} />
            ))}
          </div>
          <div className={styles.sectionCta}>
            <Button to="/for-fun" tone="personal">
              See it all on For Fun →
            </Button>
          </div>
        </div>
      </section>

      {/* 04 — Currently */}
      <section className={`${styles.section} container`}>
        <SectionHeading eyebrow="04 — Currently" title="Right now, roughly" />
        <ul className={styles.currentlyList}>
          {currently.map((item) => (
            <li key={item.label} className={styles.currentlyItem}>
              <Tag>{item.label}</Tag>
              <p className={styles.currentlyValue}>{item.value}</p>
              {item.note && <p className={styles.currentlyNote}>{item.note}</p>}
            </li>
          ))}
        </ul>
      </section>

      {/* Closing CTA */}
      <section className={`${styles.closingCta} container`}>
        <h2 className={styles.closingTitle}>Want the fuller picture?</h2>
        <p className={styles.closingSubtext}>
          Take a look at my resume, or just reach out — I like talking about this stuff.
        </p>
        <div className={styles.heroActions}>
          <Button to="/resume">View resume</Button>
          <Button to="/contact" variant="secondary">
            Contact me
          </Button>
        </div>
      </section>
    </>
  );
}
