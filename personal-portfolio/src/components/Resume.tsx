/**
 * @copyright 2026 Christopher Cardoza
 * @license Apache-2.0
 */

import { motion } from 'motion/react';

import { ExpCard } from '@/components/ExpCard';
import { SectionHeader } from '@/components/SectionHeader';
import { ToolsCard } from '@/components/ToolsCard';
import { education, experience, toolCategories, tools } from '@/constants';
import { fadeUp, staggerContainer } from '@/lib/animations';

const toolsGridClassName =
  'grid gap-4 justify-start [grid-template-columns:repeat(2,minmax(0,calc((100%-3rem)/4)))] sm:[grid-template-columns:repeat(3,minmax(0,calc((100%-3rem)/4)))]';

export const Resume = () => {
  return (
    <section id="resume" className="scroll-mt-10 py-10 lg:py-16">
      <SectionHeader
        subtitle="Resume"
        title="Education and practical experience"
      />

      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="flex flex-col gap-12"
      >
        <motion.p variants={fadeUp} className="max-w-2xl text-lg text-neutral-400">
          Here's a look at my academic background and the roles that shaped how
          I design, build, and ship software. Each step sharpened my focus on
          clean architecture and user-centered development.
        </motion.p>

        <div>
          <h3 className="mb-6 text-2xl font-semibold text-white">Education</h3>
          <motion.div
            variants={staggerContainer()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="flex flex-col"
          >
            {education.map((item) => (
              <ExpCard
                key={`${item.title}-${item.year}`}
                year={item.year}
                title={item.title}
                institute={item.institute}
                desc={item.desc}
                instituteLabel="Course by"
              />
            ))}
          </motion.div>
        </div>

        <div>
          <h3 className="mb-6 text-2xl font-semibold text-white">
            Work experience
          </h3>
          <motion.div
            variants={staggerContainer()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="flex flex-col"
          >
            {experience.map((item) => (
              <ExpCard
                key={`${item.title}-${item.year}`}
                year={item.year}
                title={item.title}
                institute={item.institute}
                desc={item.desc}
                instituteLabel="Company"
              />
            ))}
          </motion.div>
        </div>

        <div className="flex flex-col gap-10">
          <SectionHeader title="My Favorite Tools" className="mb-0" />
          {toolCategories.map((category) => (
            <div key={category}>
              <h3 className="mb-4 text-xl font-semibold text-white">
                {category}
              </h3>
              <motion.div
                variants={staggerContainer()}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className={toolsGridClassName}
              >
                {tools
                  .filter((tool) => tool.category === category)
                  .map((tool) => (
                    <ToolsCard
                      key={tool.label}
                      imgSrc={tool.imgSrc}
                      label={tool.label}
                    />
                  ))}
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
