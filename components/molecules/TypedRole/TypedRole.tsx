'use client';

import { useTypingEffect } from '@/hooks/useTypingEffect';
import s from './TypedRole.module.scss';

export function TypedRole({ words }: { words: string[] }) {
  const text = useTypingEffect(words);

  return (
    <p className={s.role} data-inspect="typing" aria-live="polite">
      <span className={s.kw}>const</span> <span className={s.fn}>role</span> ={' '}
      <span className={s.str}>&quot;{text}&quot;</span>
      <span className="caret" />
    </p>
  );
}
