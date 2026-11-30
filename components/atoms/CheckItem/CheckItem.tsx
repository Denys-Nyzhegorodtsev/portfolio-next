import type { ReactNode } from 'react';
import s from './CheckItem.module.scss';

export function CheckItem({ children }: { children: ReactNode }) {
  return <li className={s.check}>{children}</li>;
}
