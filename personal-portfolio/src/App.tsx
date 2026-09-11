/**
 * @copyright 2026 Christopher Cardoza
 * @license Apache-2.0
 */

import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { Resume } from '@/components/Resume';

export const App = () => {
  return (
    <main className="mx-auto flex max-w-4xl flex-col container p-10 lg:max-w-6xl lg:pr-10 lg:pl-0">
      <Hero />
      <Projects />
      <About />
      <Resume />
      <Contact />
    </main>
  );
};
