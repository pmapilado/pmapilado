import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { navLinks } from '../../data/site.js';
import styles from './MobileMenu.module.css';

export default function MobileMenu({ open, onClose }) {
  const panelRef = useRef(null);
  const firstLinkRef = useRef(null);

  // Lock body scroll while the menu is open.
  useEffect(() => {
    if (open) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [open]);

  // Close on Escape; move focus into the panel when it opens.
  useEffect(() => {
    if (!open) return;

    firstLinkRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      // Minimal focus trap: keep Tab cycling within the panel.
      if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll('a, button');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      className={open ? `${styles.panel} ${styles.panelOpen}` : styles.panel}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      hidden={!open}
    >
      <nav aria-label="Mobile primary">
        <ul className={styles.navList}>
          {navLinks.map((link, index) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                ref={index === 0 ? firstLinkRef : undefined}
                className={({ isActive }) =>
                  isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink
                }
                end={link.to === '/'}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <button type="button" className={styles.closeButton} onClick={onClose}>
        Close menu
      </button>
    </div>
  );
}
