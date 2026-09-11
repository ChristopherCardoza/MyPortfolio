/**
 * @copyright 2026 Christopher Cardoza
 * @license Apache-2.0
 */

import { motion } from 'motion/react';

import { SectionHeader } from '@/components/SectionHeader';
import { Button } from '@/components/ui/button';
import { fadeUp, staggerContainer } from '@/lib/animations';

export const About = () => {
  return (
    <section id="about" className="scroll-mt-10 py-10 lg:py-16">
      <SectionHeader title="Transforming Passion into Design" />
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col gap-6"
      >
        <motion.p variants={fadeUp} className="max-w-2xl text-lg text-neutral-400">
          I'm a full-stack developer based in Montreal who loves turning ideas
          into polished digital products. From thoughtful UI to reliable
          backends, I focus on building experiences that feel intentional,
          accessible, and ready for real users.
        </motion.p>
        <motion.div variants={fadeUp}>
          <Button asChild size="lg">
            <a href="#contact">Contact me</a>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};
