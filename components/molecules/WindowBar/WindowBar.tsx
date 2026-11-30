// Libraries
import { WINDOW_COLORS } from '@/lib/windowColors';

// Components
import { ColorDot } from '@/components/atoms/ColorDot/ColorDot';

// Types
import type { WindowBarProps } from './WindowBar.types';

// Styles
import styles from './WindowBar.module.scss';

/** Title bar of a drawn window. Its dots are only decoration. */
export function WindowBar({ title }: WindowBarProps) {
  return (
    <div className={styles.bar}>
      {Object.values(WINDOW_COLORS).map((color) => (
        <ColorDot key={color} color={color} size={11} />
      ))}
      <span className={styles.title}>{title}</span>
    </div>
  );
}
