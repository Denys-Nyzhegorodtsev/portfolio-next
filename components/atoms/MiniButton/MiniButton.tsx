// Libraries
import { cx } from '@/lib/cx';

// Types
import type { ComponentProps } from 'react';

// Styles
import styles from './MiniButton.module.scss';

type Size = 'sm' | 'md';
type LinkProps = { href: string; size?: Size } & ComponentProps<'a'>;
type ButtonProps = { href?: undefined; size?: Size } & ComponentProps<'button'>;

/** A small bordered button, or a link when `href` is given. */
export function MiniButton({ size = 'sm', ...props }: LinkProps | ButtonProps) {
  const className = cx(styles.mini, styles[size], props.className);

  if (props.href !== undefined) return <a {...props} className={className} />;
  return <button type="button" {...props} className={className} />;
}
