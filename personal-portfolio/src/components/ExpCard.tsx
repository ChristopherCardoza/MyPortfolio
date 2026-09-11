/**
 * @copyright 2026 Christopher Cardoza
 * @license Apache-2.0
 */

import { motion } from 'motion/react';

import { fadeUp } from '@/lib/animations';
import type { ExperienceType } from '@/types';

type ExpCardProps = ExperienceType & {
  instituteLabel?: string;
};

export const ExpCard = ({
  year,
  title,
  institute,
  desc,
  instituteLabel = 'Course by',
}: ExpCardProps) => {
  return (
    <motion.div variants={fadeUp} className="relative flex gap-4 pb-8 last:pb-0">
      <div className="flex flex-col items-center">
        <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-primary" />
        <span className="mt-2 w-px flex-1 bg-neutral-600" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-neutral-400">{year}</p>
        <h3 className="mt-1 text-xl font-semibold text-white">{title}</h3>
        <p className="mt-1 text-sm text-neutral-300">
          {instituteLabel} <span className="text-white">{institute}</span>
        </p>
        {desc ? <p className="mt-2 text-neutral-400">{desc}</p> : null}
      </div>
    </motion.div>
  );
};
