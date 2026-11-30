// Libraries
import { cx } from '@/lib/cx';

// Types
import type { MiniButtonProps } from './MiniButton.types';

// Styles
import styles from './MiniButton.module.scss';

/** A small bordered button, or a link when `href` is given. */
export function MiniButton({ size = 'sm', ...props }: MiniButtonProps) {
  const className = cx(styles.mini, styles[size], props.className);

  if (props.href !== undefined) return <a {...props} className={className} />;
  return <button type="button" {...props} className={className} />;
}
