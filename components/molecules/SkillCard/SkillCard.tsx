// Libraries
import { cx } from '@/lib/cx';

// Components
import { CodeTag } from '@/components/atoms/CodeTag/CodeTag';
import { ChipList } from '@/components/molecules/ChipList/ChipList';

// Types
import type { SkillCardProps } from './SkillCard.types';

// Styles
import styles from './SkillCard.module.scss';

export function SkillCard({ title, tag, items, className }: SkillCardProps) {
  return (
    <div className={cx(styles.skill, className)}>
      <h3 className={styles.title}>
        {title} <CodeTag label={tag} />
      </h3>
      <ChipList items={items} />
    </div>
  );
}
