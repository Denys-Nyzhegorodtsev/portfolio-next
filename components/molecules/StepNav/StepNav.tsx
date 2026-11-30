// Components
import { ArrowButton } from '@/components/atoms/ArrowButton/ArrowButton';

// Types
import type { StepNavProps } from './StepNav.types';

// Styles
import styles from './StepNav.module.scss';

/** ‹ caption › under a preview. */
export function StepNav({ caption, first, onPrev, onNext }: StepNavProps) {
  return (
    <div className={styles.steps}>
      <ArrowButton direction="prev" label="Previous" disabled={first} onClick={onPrev} />
      <span className={styles.caption}>{caption}</span>
      <ArrowButton direction="next" label="Next" onClick={onNext} />
    </div>
  );
}
