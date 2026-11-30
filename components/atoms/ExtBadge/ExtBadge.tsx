import { cx } from '@/lib/cx';
import styles from './ExtBadge.module.scss';

/** File extension: tsx, scss or anything else. */
export function ExtBadge({ ext }: { ext: string }) {
  return <span className={cx(styles.ext, styles[ext])}>{ext}</span>;
}
