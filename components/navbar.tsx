"use client";

import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Active section tracking
  useEffect(() => {
    const ids = ["about", "skills", "projects", "contact"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { root: null, threshold: 0.5 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-foreground/10"
    >
      {/* Top scroll progress */}
      <motion.div className="absolute inset-x-0 top-0 h-[2px] bg-transparent">
        <motion.div
          className="h-[2px] bg-foreground/50"
          style={{ scaleX, transformOrigin: "0% 50%" }}
        />
      </motion.div>
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
        <Link href="/" aria-label="Home" className="flex items-center gap-2 font-semibold tracking-tight">
          <Image src="/logo.svg" alt="Fayaz logo" width={28} height={28} priority />
          <span className="text-foreground hidden sm:inline"></span>
        </Link>
        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-3 text-sm">
          <Link
            href="#about"
            className={`relative inline-block rounded-md px-2 py-1 transition hover:bg-foreground/5 shine-wrap shine border-b-2 ${active === "about" ? "border-foreground" : "border-transparent"}`}
          >
            About
          </Link>
          <Link
            href="#skills"
            className={`relative inline-block rounded-md px-2 py-1 transition hover:bg-foreground/5 shine-wrap shine border-b-2 ${active === "skills" ? "border-foreground" : "border-transparent"}`}
          >
            Skills
          </Link>
          <Link
            href="#projects"
            className={`relative inline-block rounded-md px-2 py-1 transition hover:bg-foreground/5 shine-wrap shine border-b-2 ${active === "projects" ? "border-foreground" : "border-transparent"}`}
          >
            Projects
          </Link>
          <Link
            href="#contact"
            className={`relative inline-block rounded-md px-2 py-1 transition hover:bg-foreground/5 shine-wrap shine border-b-2 ${active === "contact" ? "border-foreground" : "border-transparent"}`}
          >
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" variant="outline" className="relative inline-block rounded-md px-2 py-1 transition hover:bg-foreground/5 shine-wrap shine">
            <Link href="#contact">Hire me</Link>
          </Button>
          {/* Mobile menu toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden relative"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-5 w-5">
              {/* Menu icon */}
              <motion.span
                className="absolute inset-0 flex items-center justify-center"
                initial={false}
                animate={{ opacity: open ? 0 : 1, rotate: open ? 90 : 0, scale: open ? 0.8 : 1 }}
                transition={{ duration: 0.18, ease: "easeInOut" }}
              >
                <Menu className="h-5 w-5" />
              </motion.span>
              {/* X icon */}
              <motion.span
                className="absolute inset-0 flex items-center justify-center"
                initial={false}
                animate={{ opacity: open ? 1 : 0, rotate: open ? 0 : -90, scale: open ? 1 : 0.8 }}
                transition={{ duration: 0.18, ease: "easeInOut" }}
              >
                <X className="h-5 w-5" />
              </motion.span>
            </span>
          </Button>
        </div>
      </div>
      {/* Mobile dropdown */}
      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="md:hidden absolute inset-x-0 top-14 z-50"
        >
          <div className="mx-4 rounded-lg border border-foreground/10 bg-background/95 backdrop-blur p-3 shadow-lg">
            <nav className="grid gap-1 text-sm">
              <Link href="#about" className={`relative rounded-md px-3 py-2 hover:bg-foreground/5 shine-wrap shine ${active === "about" ? "bg-foreground/5" : ""}`} onClick={() => setOpen(false)}>About</Link>
              <Link href="#skills" className={`relative rounded-md px-3 py-2 hover:bg-foreground/5 shine-wrap shine ${active === "skills" ? "bg-foreground/5" : ""}`} onClick={() => setOpen(false)}>Skills</Link>
              <Link href="#projects" className={`relative rounded-md px-3 py-2 hover:bg-foreground/5 shine-wrap shine ${active === "projects" ? "bg-foreground/5" : ""}`} onClick={() => setOpen(false)}>Projects</Link>
              <Link href="#contact" className={`relative rounded-md px-3 py-2 hover:bg-foreground/5 shine-wrap shine ${active === "contact" ? "bg-foreground/5" : ""}`} onClick={() => setOpen(false)}>Contact</Link>
              <Link href="#contact" className="relative rounded-md px-3 py-2 hover:bg-foreground/5 text-center border border-foreground/10 mt-1 shine-wrap shine" onClick={() => setOpen(false)}>Hire me</Link>
            </nav>
          </div>
        </motion.div>
      ) : null}
    </motion.header>
  );
}
