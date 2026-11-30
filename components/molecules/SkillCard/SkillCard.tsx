import { CodeTag } from '@/components/atoms/CodeTag/CodeTag';
import { ChipList } from '@/components/molecules/ChipList/ChipList';
import { cx } from '@/lib/cx';
import s from './SkillCard.module.scss';

interface Props {
  title: string;
  tag: string;
  items: string[];
  className?: string;
}

export function SkillCard({ title, tag, items, className }: Props) {
  return (
    <div className={cx(s.skill, className)}>
      <h3 className={s.title}>
        {title} <CodeTag label={tag} />
      </h3>
      <ChipList items={items} />
    </div>
  );
}
