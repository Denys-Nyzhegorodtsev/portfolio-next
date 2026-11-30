import { cx } from '@/lib/cx';
import s from './KbdKey.module.scss';

export function KbdKey({ label, className }: { label: string; className?: string }) {
  return <kbd className={cx(s.key, className)}>{label}</kbd>;
}
