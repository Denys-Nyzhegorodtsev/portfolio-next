import type { ComponentProps } from 'react';
import s from './CodeTab.module.scss';

type Props = { label: string; selected?: boolean } & ComponentProps<'button'>;

export function CodeTab({ label, selected = false, ...rest }: Props) {
  return (
    <button className={s.tab} role="tab" type="button" aria-selected={selected} {...rest}>
      {label}
    </button>
  );
}
