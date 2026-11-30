'use client';

// Hooks
import { useTypingEffect } from '@/hooks/useTypingEffect';

// Types
import type { TypedRoleProps } from './TypedRole.types';

// Styles
import styles from './TypedRole.module.scss';

export function TypedRole({ words }: TypedRoleProps) {
  const text = useTypingEffect(words);

  return (
    <p className={styles.role} data-inspect="typing" aria-live="polite">
      <span className={styles.kw}>const</span> <span className={styles.fn}>role</span> ={' '}
      <span className={styles.str}>&quot;{text}&quot;</span>
      <span className="caret" />
    </p>
  );
}
