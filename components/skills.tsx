"use client";

import { Section } from "@/components/section";
import { skills } from "@/lib/data";
import { motion } from "framer-motion";

export function Skills() {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.06 } },
  };
  const item = {
    hidden: { opacity: 0, y: 8 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };
  return (
    <Section id="skills">
      <h2 className="text-2xl font-semibold tracking-tight">Skills</h2>
      <motion.div
        className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {skills.map((s) => (
          <motion.div
            key={s}
            variants={item}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group relative rounded-md border border-foreground/10 px-3 py-2 text-sm text-foreground/80 bg-background/40 transition hover:border-foreground/20 hover:shadow-sm hover:bg-foreground/5 will-change-transform shine-wrap shine"
          >
            {s}
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
