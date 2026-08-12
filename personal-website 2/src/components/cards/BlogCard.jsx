import { Link } from 'react-router-dom';
import Tag from '../ui/Tag.jsx';
import styles from './BlogCard.module.css';

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function BlogCard({ note }) {
  return (
    <Link to={`/notes/${note.slug}`} className={styles.card}>
      {note.coverImage && (
        <div className={styles.imageWrap}>
          <img
            src={note.coverImage.src}
            alt={note.coverImage.alt}
            loading="lazy"
            width="480"
            height="300"
            className={styles.image}
          />
        </div>
      )}
      <div className={styles.body}>
        <p className={styles.meta}>
          <time dateTime={note.date}>{formatDate(note.date)}</time> · {note.category}
        </p>
        <h3 className={styles.title}>{note.title}</h3>
        <p className={styles.excerpt}>{note.excerpt}</p>
        <ul className={styles.tags}>
          {note.tags.map((tag) => (
            <li key={tag}>
              <Tag tone="personal-2">{tag}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
