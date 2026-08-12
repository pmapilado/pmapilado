import { useParams, Link, Navigate } from 'react-router-dom';
import SEO from '../components/layout/SEO.jsx';
import Tag from '../components/ui/Tag.jsx';
import { notes } from '../data/notes.js';
import styles from './NoteDetail.module.css';

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function NoteDetail() {
  const { slug } = useParams();
  const note = notes.find((n) => n.slug === slug);

  if (!note) {
    return <Navigate to="/notes" replace />;
  }

  return (
    <>
      <SEO title={note.title} description={note.excerpt} image={note.coverImage?.src} />

      <article className={`${styles.article} container-narrow`}>
        <Link to="/notes" className={`${styles.back} link-underline`}>
          ← Back to all notes
        </Link>

        <p className={styles.meta}>
          <time dateTime={note.date}>{formatDate(note.date)}</time> · {note.category}
        </p>
        <h1 className={styles.title}>{note.title}</h1>

        {note.coverImage && (
          <img
            src={note.coverImage.src}
            alt={note.coverImage.alt}
            loading="lazy"
            width="900"
            height="560"
            className={styles.coverImage}
          />
        )}

        <div className={styles.body}>
          {note.content.map((paragraph, index) => (
            <p key={index} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>

        <ul className={styles.tags}>
          {note.tags.map((tag) => (
            <li key={tag}>
              <Tag tone="personal-2">{tag}</Tag>
            </li>
          ))}
        </ul>
      </article>
    </>
  );
}
