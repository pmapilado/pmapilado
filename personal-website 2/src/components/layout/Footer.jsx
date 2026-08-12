import { NavLink } from 'react-router-dom';
import { navLinks, socialLinks, footerNote, siteConfig } from '../../data/site.js';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.column}>
          <p className={styles.brand}>{siteConfig.title}</p>
          <p className={styles.tagline}>{siteConfig.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={`${styles.navLink} link-underline`}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <ul className={styles.socialList}>
          {socialLinks.map((social) => (
            <li key={social.label}>
              <a href={social.href} className={`${styles.socialLink} link-underline`}>
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className={styles.note}>{footerNote}</p>
    </footer>
  );
}
