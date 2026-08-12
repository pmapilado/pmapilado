import { useState } from 'react';
import SEO from '../components/layout/SEO.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Button from '../components/ui/Button.jsx';
import { socialLinks } from '../data/site.js';
import { profile } from '../data/profile.js';
import styles from './Contact.module.css';

// ---------------------------------------------------------------------------
// FORMSPREE SETUP (do this once, takes about two minutes):
// 1. Go to https://formspree.io and create a free account.
// 2. Create a new form and copy the endpoint URL it gives you — it looks
//    like https://formspree.io/f/abcdwxyz.
// 3. Replace the placeholder FORMSPREE_ENDPOINT value below with that URL.
// Until you do that, the form will fail to submit silently past this
// placeholder, so a mailto: fallback link is shown underneath the form as
// a backup way to reach Patricia either way.
// ---------------------------------------------------------------------------
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID';

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('submitting');

    const form = event.target;
    const data = new FormData(form);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with Patricia Apilado about UX content strategy, information architecture, or just to say hello."
      />

      <section className={`${styles.header} container-narrow`}>
        <SectionHeading title="Let's talk" description="Whether it's a project, a question, or just to say hello." />
      </section>

      <section className={`${styles.links} container-narrow`}>
        {socialLinks.map((social) => (
          <Button key={social.label} href={social.href} variant="secondary">
            {social.label}
          </Button>
        ))}
      </section>

      <section className={`${styles.formSection} container-narrow`}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="name" className={styles.label}>
              Name
            </label>
            <input id="name" name="name" type="text" required className={styles.input} />
          </div>

          <div className={styles.field}>
            <label htmlFor="email" className={styles.label}>
              Email
            </label>
            <input id="email" name="email" type="email" required className={styles.input} />
          </div>

          <div className={styles.field}>
            <label htmlFor="message" className={styles.label}>
              Message
            </label>
            <textarea id="message" name="message" required rows="6" className={styles.textarea} />
          </div>

          <Button type="submit" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Sending…' : 'Send message'}
          </Button>

          {status === 'success' && (
            <p className={styles.success} role="status">
              Thanks! Your message is on its way — I'll get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className={styles.errorMsg} role="alert">
              Something went wrong sending that. In the meantime, feel free to email me directly at{' '}
              <a href={`mailto:${profile.email}`} className="link-underline">
                {profile.email}
              </a>
              .
            </p>
          )}
        </form>

        <p className={styles.fallback}>
          Prefer email? Reach me directly at{' '}
          <a href={`mailto:${profile.email}`} className="link-underline">
            {profile.email}
          </a>
          .
        </p>
      </section>
    </>
  );
}
