import SEO from '../components/layout/SEO.jsx';
import Button from '../components/ui/Button.jsx';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="This page doesn't exist — let's get you back on track." />
      <section className={`${styles.wrapper} container-narrow`}>
        <p className={styles.eyebrow}>404</p>
        <h1 className={styles.title}>This page wandered off.</h1>
        <p className={styles.text}>
          The page you're looking for doesn't exist, or has moved. Let's get you back somewhere useful.
        </p>
        <Button to="/">Back to home</Button>
      </section>
    </>
  );
}
