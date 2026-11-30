import { cx } from '@/lib/cx';
import s from './HintToast.module.scss';

export function HintToast({ text, visible }: { text: string; visible?: boolean }) {
  return <div className={cx(s.hint, visible && s.on)}>{text}</div>;
}
