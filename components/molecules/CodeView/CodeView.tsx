// Libraries
import { cx } from '@/lib/cx';

// Types
import type { Ref } from 'react';

// Styles
import styles from './CodeView.module.scss';

interface Props {
  /** Output of highlight(), which escapes the source */
  html: string;
  lines: number;
  className?: string;
  /** The scrolling element */
  ref?: Ref<HTMLDivElement>;
}

/** Highlighted source with line numbers. */
export function CodeView({ html, lines, className, ref }: Props) {
  const numbers = Array.from({ length: lines }, (_, i) => i + 1).join('\n');

  return (
    <div ref={ref} className={cx(styles.view, className)}>
      <div className={styles.ln}>{numbers}</div>
      <pre className={styles.code} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
