import { useParams, Link, Navigate } from 'react-router-dom';
import SEO from '../components/layout/SEO.jsx';
import Tag from '../components/ui/Tag.jsx';
import Button from '../components/ui/Button.jsx';
import { workProjects } from '../data/work.js';
import styles from './WorkDetail.module.css';

export default function WorkDetail() {
  const { slug } = useParams();
  const project = workProjects.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  return (
    <>
      <SEO title={project.title} description={project.summary} image={project.images?.[0]?.src} />

      <article className={`${styles.article} container-narrow`}>
        <Link to="/work" className={`${styles.back} link-underline`}>
          ← Back to all work
        </Link>

        <p className={styles.meta}>
          {project.client} · {project.year} · {project.role}
        </p>
        <h1 className={styles.title}>{project.title}</h1>

        <ul className={styles.tags}>
          {project.category.map((cat) => (
            <li key={cat}>
              <Tag>{cat}</Tag>
            </li>
          ))}
        </ul>

        {project.images?.[0] && (
          <img
            src={project.images[0].src}
            alt={project.images[0].alt}
            loading="lazy"
            width="900"
            height="600"
            className={styles.heroImage}
          />
        )}

        <section className={styles.block}>
          <h2 className={styles.heading}>The Challenge</h2>
          <p className={styles.text}>{project.challenge}</p>
        </section>

        <section className={styles.block}>
          <h2 className={styles.heading}>The Approach</h2>
          <p className={styles.text}>{project.approach}</p>
        </section>

        {project.process?.length > 0 && (
          <section className={styles.block}>
            <h2 className={styles.heading}>Process</h2>
            <ol className={styles.orderedList}>
              {project.process.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        )}

        {project.images?.[1] && (
          <img
            src={project.images[1].src}
            alt={project.images[1].alt}
            loading="lazy"
            width="900"
            height="600"
            className={styles.inlineImage}
          />
        )}

        {project.deliverables?.length > 0 && (
          <section className={styles.block}>
            <h2 className={styles.heading}>Deliverables</h2>
            <ul className={styles.list}>
              {project.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        <section className={styles.block}>
          <h2 className={styles.heading}>Results</h2>
          <p className={styles.text}>{project.results}</p>
        </section>

        {project.skills?.length > 0 && (
          <section className={styles.block}>
            <h2 className={styles.heading}>Skills Applied</h2>
            <ul className={styles.tags}>
              {project.skills.map((skill) => (
                <li key={skill}>
                  <Tag>{skill}</Tag>
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.images?.[2] && (
          <img
            src={project.images[2].src}
            alt={project.images[2].alt}
            loading="lazy"
            width="900"
            height="600"
            className={styles.inlineImage}
          />
        )}

        {project.links?.length > 0 && (
          <section className={styles.block}>
            <h2 className={styles.heading}>Related Links</h2>
            <ul className={styles.linkList}>
              {project.links.map((link) => (
                <li key={link.url}>
                  <a href={link.url} className="link-underline" target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className={styles.cta}>
          <Button to="/contact">Let's talk about your project</Button>
        </div>
      </article>
    </>
  );
}
