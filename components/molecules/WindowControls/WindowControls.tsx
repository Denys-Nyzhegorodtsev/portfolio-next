// Components
import { WindowButton } from '@/components/atoms/WindowButton/WindowButton';

// Types
import type { WindowControlsProps } from './WindowControls.types';

// Styles
import styles from './WindowControls.module.scss';

/** Window buttons, like macOS: close, minimise, zoom. */
export function WindowControls({ closeLabel, minLabel, maxLabel, onClose, onMin, onMax }: WindowControlsProps) {
  return (
    <div className={styles.lights}>
      <WindowButton action="close" label={closeLabel} onClick={onClose} />
      <WindowButton action="min" label={minLabel} onClick={onMin} />
      <WindowButton action="max" label={maxLabel} onClick={onMax} />
    </div>
  );
}
