import type { Ref } from 'react';
import { cx } from '@/lib/cx';
import s from './CodeView.module.scss';

interface Props {
  /** Output of highlight(), which escapes the source */
  html: string;
  lines: number;
  className?: string;
  /** The scrolling element */
  ref?: Ref<HTMLDivElement>;
}

/** Highlighted source with line numbers. */
export function CodeView({ html, lines, className, ref }: Props) {
  const numbers = Array.from({ length: lines }, (_, i) => i + 1).join('\n');

  return (
    <div ref={ref} className={cx(s.view, className)}>
      <div className={s.ln}>{numbers}</div>
      <pre className={s.code} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
