import type { ComponentProps } from 'react';
import s from './ArrowButton.module.scss';

type Props = { direction: 'prev' | 'next'; label: string } & ComponentProps<'button'>;

export function ArrowButton({ direction, label, ...rest }: Props) {
  return (
    <button type="button" className={s.arrow} aria-label={label} {...rest}>
      {direction === 'prev' ? '‹' : '›'}
    </button>
  );
}
