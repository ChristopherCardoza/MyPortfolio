/**
 * @copyright 2026 Christopher Cardoza
 * @license Apache-2.0
 */

import { Sparkles } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { fadeUp, staggerContainer } from "@/lib/animations";

export const Hero = () => {
  return (
    <section id="hero" className="scroll-mt-10 py-10 lg:py-16">
      <motion.div
        variants={staggerContainer()}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col gap-6"
      >
        <motion.div variants={fadeUp} className="flex items-center gap-2">
          <Sparkles className="size-6 text-primary" />
          <span className="text-sm uppercase tracking-widest text-neutral-400">
            Portfolio
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl"
        >
          Hi I'm Chris, Full Stack Developer 😎
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="max-w-2xl text-lg text-neutral-400"
        >
          Building modern experiences with clean design, solid architecture, and
          thoughtful interactions.
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-2">
          <Button asChild size="lg">
            <a href="#projects">My projects</a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a
              href={`${import.meta.env.BASE_URL}Christopher_Cardoza_Resume.pdf`}
              download
            >
              Download CV
            </a>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};
