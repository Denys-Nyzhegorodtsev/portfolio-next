import Link from 'next/link';
import type { ComponentProps } from 'react';
import { cx } from '@/lib/cx';
import s from './IconButton.module.scss';

type LinkProps = { to: string } & Omit<ComponentProps<typeof Link>, 'href'>;
type ButtonProps = { to?: undefined } & ComponentProps<'button'>;

/** A square button of the top bar, or a link when `to` is given. */
export function IconButton(props: LinkProps | ButtonProps) {
  const className = cx(s.iconBtn, props.className);

  if (props.to !== undefined) {
    const { to, ...rest } = props;
    return <Link {...rest} href={to} className={className} />;
  }
  return <button type="button" {...props} className={className} />;
}
