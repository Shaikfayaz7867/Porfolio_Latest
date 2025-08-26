import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";
import { SectionDivider } from "@/components/section-divider";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <Hero />

      {/* Anchors to be implemented next */}
      <SectionDivider />
      <About />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Contact />
    </main>
  );
}
