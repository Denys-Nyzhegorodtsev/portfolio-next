// Libraries
import { cx } from '@/lib/cx';

// Types
import type { ExtBadgeProps } from './ExtBadge.types';

// Styles
import styles from './ExtBadge.module.scss';

/** File extension: tsx, scss or anything else. */
export function ExtBadge({ ext }: ExtBadgeProps) {
  return <span className={cx(styles.ext, styles[ext])}>{ext}</span>;
}
