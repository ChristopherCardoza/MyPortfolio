/**
 * @copyright 2026 Christopher Cardoza
 * @license Apache-2.0
 */

import { motion } from 'motion/react';

import { fadeUp } from '@/lib/animations';
import type { ToolsType } from '@/types';

type ToolsCardProps = Pick<ToolsType, 'imgSrc' | 'label'>;

export const ToolsCard = ({ imgSrc, label }: ToolsCardProps) => {
  return (
    <motion.div
      variants={fadeUp}
      className="flex w-full flex-col items-center gap-3 rounded-lg border border-neutral-600 bg-neutral-900 p-4 transition duration-200 hover:border-primary"
    >
      <img src={imgSrc} alt={label} className="size-10 object-contain" />
      <span className="text-sm text-neutral-300">{label}</span>
    </motion.div>
  );
};
