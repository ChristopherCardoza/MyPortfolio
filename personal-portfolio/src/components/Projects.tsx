/**
 * @copyright 2026 Christopher Cardoza
 * @license Apache-2.0
 */

import { motion } from 'motion/react';

import { ProjectCard } from '@/components/ProjectCard';
import { SectionHeader } from '@/components/SectionHeader';
import { projectsData } from '@/constants';
import { staggerContainer } from '@/lib/animations';

export const Projects = () => {
  return (
    <section id="projects" className="scroll-mt-10 py-10 lg:py-16">
      <SectionHeader title="My featured projects" />
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-6 sm:grid-cols-2"
      >
        {projectsData.map((project) => (
          <ProjectCard
            key={`${project.title}-${project.imgSrc}`}
            imgSrc={project.imgSrc}
            title={project.title}
            projectLink={project.projectLink}
            tags={project.tags}
          />
        ))}
      </motion.div>
    </section>
  );
};
