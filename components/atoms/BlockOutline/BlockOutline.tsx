import { cx } from '@/lib/cx';
import s from './BlockOutline.module.scss';

/** Outline around a block on the page, with its name on top. */
export function BlockOutline({ box, label, visible }: { box: DOMRect | null; label?: string; visible?: boolean }) {
  const style = box
    ? { left: box.left - 4, top: box.top - 4, width: box.width + 8, height: box.height + 8 }
    : undefined;

  return (
    <div className={cx(s.hl, visible && box && s.on)} style={style} aria-hidden="true">
      {label && <div className={s.hlLabel}>{label}</div>}
    </div>
  );
}
