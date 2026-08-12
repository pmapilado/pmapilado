import styles from './Tag.module.css';

// Small pill for skills/categories. tone: 'default' (clay) | 'personal' (sage)
// | 'personal-2' (dusty blue) — used for variety on the For Fun page.
export default function Tag({ children, tone = 'default', as: Tag_ = 'span' }) {
  const className = [styles.tag, styles[tone] || styles.default].join(' ');
  return <Tag_ className={className}>{children}</Tag_>;
}
