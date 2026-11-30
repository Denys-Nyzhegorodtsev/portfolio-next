import { SectionEyebrow } from '@/components/atoms/SectionEyebrow/SectionEyebrow';
import { cx } from '@/lib/cx';
import s from './SectionHead.module.scss';

interface Props {
  eyebrow: string;
  title: string;
  text?: string;
  className?: string;
}

export function SectionHead({ eyebrow, title, text, className }: Props) {
  return (
    <div className={cx(s.head, className)}>
      <SectionEyebrow text={eyebrow} />
      <h2 className={s.title}>{title}</h2>
      {text && <p className={s.text}>{text}</p>}
    </div>
  );
}
