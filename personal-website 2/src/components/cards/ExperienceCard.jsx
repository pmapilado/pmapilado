import styles from './ExperienceCard.module.css';

export default function ExperienceCard({ job }) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.role}>{job.role}</h3>
          <p className={styles.company}>
            {job.company}
            {job.location ? `  ·  ${job.location}` : ''}
          </p>
        </div>
        <p className={styles.dates}>{job.dates}</p>
      </div>
      <p className={styles.description}>{job.description}</p>
      {job.accomplishments?.length > 0 && (
        <ul className={styles.list}>
          {job.accomplishments.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
