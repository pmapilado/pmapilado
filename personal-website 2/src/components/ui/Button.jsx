import { Link } from 'react-router-dom';
import styles from './Button.module.css';

// Renders <Link> for internal routes, <a> for external hrefs, or <button>
// when no href/to is given. Variants: primary | secondary | ghost.
export default function Button({
  children,
  variant = 'primary',
  to,
  href,
  onClick,
  type = 'button',
  tone = 'default',
  ...rest
}) {
  const className = [
    styles.button,
    styles[variant],
    tone === 'personal' ? styles.personal : '',
  ]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    const isExternal = /^https?:\/\//.test(href) || href.startsWith('mailto:');
    return (
      <a
        href={href}
        className={className}
        {...(isExternal && !href.startsWith('mailto:')
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={className} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
