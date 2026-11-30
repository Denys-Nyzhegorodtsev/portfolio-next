import s from './CodeTag.module.scss';

export function CodeTag({ label }: { label: string }) {
  return <code className={s.tag}>{label}</code>;
}
