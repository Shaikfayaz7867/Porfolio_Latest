"use client";
import { Section } from "@/components/section";
import { motion } from "framer-motion";
import { Parallax } from "@/components/parallax";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AnimatedAvatar } from "@/components/animated-avatar";

export function About() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };
  const item = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };
  return (
    <Section id="about" className="relative">
      {/* Parallax accent */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        aria-hidden
      >
        <Parallax yFrom={-8} yTo={14}>
          <div className="absolute -left-10 top-10 h-56 w-56 rounded-full bg-gradient-to-tr from-foreground/10 to-transparent blur-3xl" />
        </Parallax>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] items-start gap-8">
        <motion.div
          className="relative h-40 w-40 md:h-44 md:w-44 mx-auto md:mx-0"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Gradient halo */}
          <div className="absolute -inset-2 -z-10 rounded-full bg-[conic-gradient(at_30%_30%,theme(colors.violet.500/.25),theme(colors.teal.400/.25),theme(colors.blue.500/.25),transparent_60%)] blur-xl" />
          <AnimatedAvatar
            src="/avatar.png"
            alt="Profile"
            className="h-40 w-40 md:h-44 md:w-44"
            rounded="rounded-full"
          />
        </motion.div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">About me</h2>
          <p className="mt-3 text-foreground/80">
            I am a passionate React Developer with experience in building modern, responsive, and user-friendly web applications. Skilled in React, Next.js, Tailwind CSS, and state management tools, I enjoy turning complex problems into elegant solutions while ensuring performance and scalability.
          </p>
          {/* Actions */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button asChild size="sm" className="shine-wrap shine">
              <Link href="#projects">View Projects</Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="shine-wrap shine">
              <Link href="#contact">Get in touch</Link>
            </Button>
          </div>
          <motion.ul
            className="mt-6 space-y-3 text-sm text-foreground/70"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.li variants={item}>• 3+ years building React apps</motion.li>
            <motion.li variants={item}>• Strong with TypeScript, Tailwind, and animations</motion.li>
            <motion.li variants={item}>• Comfortable across product, design, and dev workflows</motion.li>
          </motion.ul>
          {/* Tags / skills snapshot */}
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              "ReactJS",
              "TypeScript",
              "Tailwind",
              "Rest API's",
              "ExpressJS",
              "NodeJS",
              "MongoDB",
              "Vercel",
            ].map((t) => (
              <span
                key={t}
                className="relative rounded-md border border-foreground/10 px-2 py-1 text-xs text-foreground/70 transition hover:bg-foreground/5 hover:shadow-sm hover:border-foreground/20 shine-wrap shine"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
