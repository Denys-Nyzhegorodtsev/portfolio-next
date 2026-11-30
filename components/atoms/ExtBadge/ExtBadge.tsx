import { cx } from '@/lib/cx';
import s from './ExtBadge.module.scss';

/** File extension: tsx, scss or anything else. */
export function ExtBadge({ ext }: { ext: string }) {
  return <span className={cx(s.ext, s[ext])}>{ext}</span>;
}
