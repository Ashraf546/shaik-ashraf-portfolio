"use client";

import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { useReveal } from "@/lib/hooks";
import { SmoothScroll } from "@/lib/scroll";

export function App() {
  useReveal();

  return (
    <SmoothScroll>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Work />
        <Certifications />
        <Experience />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
