import { Link } from 'react-router-dom';
import Tag from '../ui/Tag.jsx';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project }) {
  const cover = project.images?.[0];

  return (
    <Link to={`/work/${project.slug}`} className={styles.card}>
      {cover && (
        <div className={styles.imageWrap}>
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            width="480"
            height="320"
            className={styles.image}
          />
        </div>
      )}
      <div className={styles.body}>
        <p className={styles.meta}>
          {project.client} · {project.year}
        </p>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>
        <ul className={styles.tags}>
          {project.category.map((cat) => (
            <li key={cat}>
              <Tag>{cat}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
