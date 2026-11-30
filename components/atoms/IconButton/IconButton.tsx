// Libraries
import Link from 'next/link';
import { cx } from '@/lib/cx';

// Types
import type { IconButtonProps } from './IconButton.types';

// Styles
import styles from './IconButton.module.scss';

/** A square button of the top bar, or a link when `to` is given. */
export function IconButton(props: IconButtonProps) {
  const className = cx(styles.iconBtn, props.className);

  if (props.to !== undefined) {
    const { to, ...rest } = props;
    return <Link {...rest} href={to} className={className} />;
  }
  return <button type="button" {...props} className={className} />;
}
