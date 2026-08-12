import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import styles from './SectionHeading.module.css';

// Used for the "01 — What I Do" style section headers throughout the site.
// The gentle scroll-reveal is intentionally restrained to headings only.
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'default',
  as: Heading = 'h2',
}) {
  const { ref, visible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal-visible' : ''} ${styles.wrapper} ${
        align === 'center' ? styles.center : ''
      }`}
    >
      {eyebrow && (
        <p className={tone === 'personal' ? `${styles.eyebrow} ${styles.eyebrowPersonal}` : styles.eyebrow}>
          {eyebrow}
        </p>
      )}
      <Heading className={styles.title}>{title}</Heading>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
