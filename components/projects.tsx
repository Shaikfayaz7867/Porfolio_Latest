"use client";

import { Section } from "@/components/section";
import { projects } from "@/lib/data";
import { ProjectCard } from "@/components/project-card";
import { motion } from "framer-motion";
import { Parallax } from "@/components/parallax";

export function Projects() {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };
  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };
  return (
    <Section id="projects" className="relative">
      {/* Parallax accent */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        aria-hidden
      >
        <Parallax yFrom={10} yTo={-16}>
          <div className="absolute right-0 top-20 h-64 w-64 rounded-full bg-gradient-to-tr from-foreground/10 to-transparent blur-3xl" />
        </Parallax>
      </div>
      <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
      <motion.div
        className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {projects.map((p) => (
          <motion.div key={p.title} variants={item} whileHover={{ y: -6 }}>
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
