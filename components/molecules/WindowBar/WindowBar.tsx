import { ColorDot } from '@/components/atoms/ColorDot/ColorDot';
import { WINDOW_COLORS } from '@/lib/windowColors';
import s from './WindowBar.module.scss';

/** Title bar of a drawn window. Its dots are only decoration. */
export function WindowBar({ title }: { title: string }) {
  return (
    <div className={s.bar}>
      {Object.values(WINDOW_COLORS).map((color) => (
        <ColorDot key={color} color={color} size={11} />
      ))}
      <span className={s.title}>{title}</span>
    </div>
  );
}
