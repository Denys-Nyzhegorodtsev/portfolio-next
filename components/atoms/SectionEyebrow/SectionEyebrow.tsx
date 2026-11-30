import s from './SectionEyebrow.module.scss';

/** Small "// label" above a section title. */
export function SectionEyebrow({ text }: { text: string }) {
  return <div className={s.eyebrow}>{text}</div>;
}
