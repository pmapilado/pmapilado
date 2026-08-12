import styles from './PhotoGrid.module.css';

// Responsive photo collection grid. Accepts an array of { src, alt } and
// does NOT require uniform image dimensions — each tile uses object-fit:
// cover with a varying aspect-ratio so a mixed set of photos still lines up
// cleanly. Images are lazy-loaded and alt text always comes from data.
export default function PhotoGrid({ images = [], tone = 'default' }) {
  if (images.length === 0) return null;

  return (
    <ul className={`${styles.grid} ${tone === 'personal' ? styles.personal : ''}`}>
      {images.map((image, index) => (
        <li
          key={image.src}
          className={styles.tile}
          style={{ '--aspect': aspectForIndex(index) }}
        >
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            width="480"
            height="360"
            className={styles.image}
          />
        </li>
      ))}
    </ul>
  );
}

// A small deterministic pattern of aspect ratios so the grid has visual
// rhythm without needing uniform source images.
function aspectForIndex(index) {
  const ratios = ['4 / 5', '1 / 1', '3 / 4', '4 / 3'];
  return ratios[index % ratios.length];
}
