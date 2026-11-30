// Libraries
import { cx } from '@/lib/cx';

// Components
import { CodeTag } from '@/components/atoms/CodeTag/CodeTag';
import { ChipList } from '@/components/molecules/ChipList/ChipList';

// Styles
import styles from './SkillCard.module.scss';

interface Props {
  title: string;
  tag: string;
  items: string[];
  className?: string;
}

export function SkillCard({ title, tag, items, className }: Props) {
  return (
    <div className={cx(styles.skill, className)}>
      <h3 className={styles.title}>
        {title} <CodeTag label={tag} />
      </h3>
      <ChipList items={items} />
    </div>
  );
}
