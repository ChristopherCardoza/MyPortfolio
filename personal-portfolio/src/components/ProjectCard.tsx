/**
 * @copyright 2026 Christopher Cardoza
 * @license Apache-2.0
 */

import { motion } from 'motion/react';

import { fadeUp } from '@/lib/animations';
import type { ProjectType } from '@/types';

type ProjectCardProps = Pick<ProjectType, 'imgSrc' | 'title' | 'projectLink'> & {
  tags?: string[];
};

export const ProjectCard = ({
  imgSrc,
  title,
  projectLink,
  tags,
}: ProjectCardProps) => {
  return (
    <motion.div variants={fadeUp} className="group">
      <a
        href={projectLink}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden rounded-lg border border-neutral-600 bg-neutral-900 transition duration-200 hover:border-primary"
      >
        <div className="aspect-video overflow-hidden bg-neutral-800">
          <img
            src={imgSrc}
            alt={title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          {tags && tags.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-neutral-600 px-2 py-0.5 text-xs text-neutral-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </a>
    </motion.div>
  );
};
