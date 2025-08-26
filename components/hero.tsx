"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Parallax } from "@/components/parallax";

export function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center sm:text-left"
      >
        <p className="text-sm text-foreground/60 mb-3">Hi, I&apos;m</p>
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-tight"
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 1 },
            show: { opacity: 1, transition: { staggerChildren: 0.06 } },
          }}
        >
          {"Fayaz Ahamed — Frontend Developer".split(" ").map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-2"
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } } }}
            >
              {/* Split into letters for smoother motion */}
              {word.split("").map((char, j) => (
                <motion.span
                  key={j}
                  className="inline-block"
                  variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.25 } } }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.span>
          ))}
        </motion.h1>
        <p className="mt-4 max-w-2xl text-foreground/70 mx-auto sm:mx-0 text-base sm:text-lg">
          I craft modern, performant web apps with React, TypeScript, and a focus on UX        </p>
        <Parallax yFrom={20} yTo={-20} className="mt-8">
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <Button asChild className="shine-wrap shine">
              <Link href="#projects">View Projects</Link>
            </Button>
            <Button asChild variant="outline" className="shine-wrap shine">
              <Link href="#contact">Get in touch</Link>
            </Button>
          </div>
        </Parallax>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_60%)]"
        aria-hidden
      >
        <Parallax yFrom={-10} yTo={30}>
          <div className="absolute left-1/2 top-10 -translate-x-1/2 h-72 w-72 rounded-full bg-gradient-to-tr from-foreground/10 to-foreground/0 blur-3xl" />
        </Parallax>
      </motion.div>

      {/* Site-wide AuroraBG is applied in layout; no per-hero background needed. */}
    </section>
  );
}
