/**
 * @copyright 2026 Christopher Cardoza
 * @license Apache-2.0
 */

"use client";

import { ContactBand } from "@/components/ContactBand";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Pets } from "@/components/Pets";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { useReveal } from "@/hooks/useReveal";

export const App = () => {
  useReveal();

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <section className="panel" id="projects">
          <div className="container">
            <Projects />
            <Experience />
            <ContactBand />
            <Education />
          </div>
        </section>
        <Skills />
        <Pets />
      </main>
      <Footer />
    </>
  );
};
