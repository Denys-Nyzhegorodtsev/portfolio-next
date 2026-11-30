'use client';

import { PeriodLabel } from '@/components/atoms/PeriodLabel/PeriodLabel';
import { ChipList } from '@/components/molecules/ChipList/ChipList';
import type { Project } from '@/content/types';
import { useTilt } from '@/hooks/useTilt';
import { cx } from '@/lib/cx';
import styles from './ProjectCard.module.scss';

export function ProjectCard({ project }: { project: Project }) {
  const tilt = useTilt({ max: 6 });

  return (
    <article className={cx(styles.card, 'reveal', project.wide && styles.wide)} data-inspect="card" {...tilt}>
      <div className={styles.top}>
        <h3 className={styles.title}>{project.name}</h3>
        <PeriodLabel text={project.when} />
      </div>
      <div className={styles.role}>{project.role}</div>
      <p className={styles.text}>{project.text}</p>
      <ChipList className={styles.tech} items={project.stack} />
    </article>
  );
}
