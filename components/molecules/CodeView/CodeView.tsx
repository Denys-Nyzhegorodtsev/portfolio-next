// Libraries
import { cx } from '@/lib/cx';

// Types
import type { CodeViewProps } from './CodeView.types';

// Styles
import styles from './CodeView.module.scss';

/** Highlighted source with line numbers. */
export function CodeView({ html, lines, className, ref }: CodeViewProps) {
  const numbers = Array.from({ length: lines }, (_, i) => i + 1).join('\n');

  return (
    <div ref={ref} className={cx(styles.view, className)}>
      <div className={styles.ln}>{numbers}</div>
      <pre className={styles.code} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
