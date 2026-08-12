import styles from './InterestCard.module.css';

// Warm, photo-forward card used on For Fun (and, in a smaller row, on the
// Home page's Beyond Work section).
export default function InterestCard({ interest }) {
  const cover = interest.images?.[0];

  return (
    <article className={styles.card}>
      {cover && (
        <div className={styles.imageWrap}>
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            width="480"
            height="360"
            className={styles.image}
          />
        </div>
      )}
      <div className={styles.body}>
        <p className={styles.label}>
          {interest.icon && <span aria-hidden="true">{interest.icon} </span>}
          {interest.label}
        </p>
        <p className={styles.description}>{interest.description}</p>
      </div>
    </article>
  );
}
