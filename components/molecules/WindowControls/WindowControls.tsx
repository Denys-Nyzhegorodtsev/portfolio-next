import { WindowButton } from '@/components/atoms/WindowButton/WindowButton';
import s from './WindowControls.module.scss';

interface Props {
  closeLabel: string;
  minLabel: string;
  maxLabel: string;
  onClose: () => void;
  onMin: () => void;
  onMax: () => void;
}

/** Window buttons, like macOS: close, minimise, zoom. */
export function WindowControls({ closeLabel, minLabel, maxLabel, onClose, onMin, onMax }: Props) {
  return (
    <div className={s.lights}>
      <WindowButton action="close" label={closeLabel} onClick={onClose} />
      <WindowButton action="min" label={minLabel} onClick={onMin} />
      <WindowButton action="max" label={maxLabel} onClick={onMax} />
    </div>
  );
}
