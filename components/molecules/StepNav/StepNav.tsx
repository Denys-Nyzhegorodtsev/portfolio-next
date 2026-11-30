// Components
import { ArrowButton } from '@/components/atoms/ArrowButton/ArrowButton';

// Styles
import styles from './StepNav.module.scss';

interface Props {
  caption: string;
  first?: boolean;
  onPrev: () => void;
  onNext: () => void;
}

/** ‹ caption › under a preview. */
export function StepNav({ caption, first, onPrev, onNext }: Props) {
  return (
    <div className={styles.steps}>
      <ArrowButton direction="prev" label="Previous" disabled={first} onClick={onPrev} />
      <span className={styles.caption}>{caption}</span>
      <ArrowButton direction="next" label="Next" onClick={onNext} />
    </div>
  );
}
