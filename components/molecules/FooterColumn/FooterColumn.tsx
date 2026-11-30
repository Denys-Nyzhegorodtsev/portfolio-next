// Types
import type { ReactNode } from 'react';

// Styles
import styles from './FooterColumn.module.scss';

export function FooterColumn({ title, as: Tag = 'div', children }: { title: string; as?: 'div' | 'nav'; children: ReactNode }) {
  return (
    <Tag aria-label={Tag === 'nav' ? title : undefined}>
      <h2 className={styles.title}>{title}</h2>
      {children}
    </Tag>
  );
}
