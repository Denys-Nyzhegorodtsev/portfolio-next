'use client';

import { PeriodLabel } from '@/components/atoms/PeriodLabel/PeriodLabel';
import { ChipList } from '@/components/molecules/ChipList/ChipList';
import type { Project } from '@/content/types';
import { useTilt } from '@/hooks/useTilt';
import { cx } from '@/lib/cx';
import s from './ProjectCard.module.scss';

export function ProjectCard({ project }: { project: Project }) {
  const tilt = useTilt({ max: 6 });

  return (
    <article className={cx(s.card, 'reveal', project.wide && s.wide)} data-inspect="card" {...tilt}>
      <div className={s.top}>
        <h3 className={s.title}>{project.name}</h3>
        <PeriodLabel text={project.when} />
      </div>
      <div className={s.role}>{project.role}</div>
      <p className={s.text}>{project.text}</p>
      <ChipList className={s.tech} items={project.stack} />
    </article>
  );
}
