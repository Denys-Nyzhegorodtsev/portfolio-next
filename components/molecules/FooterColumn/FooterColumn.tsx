// Types
import type { FooterColumnProps } from './FooterColumn.types';

// Styles
import styles from './FooterColumn.module.scss';

export function FooterColumn({ title, as: Tag = 'div', children }: FooterColumnProps) {
  return (
    <Tag aria-label={Tag === 'nav' ? title : undefined}>
      <h2 className={styles.title}>{title}</h2>
      {children}
    </Tag>
  );
}
