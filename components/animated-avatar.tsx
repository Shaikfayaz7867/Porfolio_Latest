"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type AnimatedAvatarProps = {
  src: string;
  alt: string;
  className?: string;
  rounded?: string; // e.g., "rounded-xl" or "rounded-full"
};

export function AnimatedAvatar({ src, alt, className = "", rounded = "rounded-xl" }: AnimatedAvatarProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Image */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 176px, 160px"
        className={`${rounded} object-cover object-top`}
        priority
      />

      {/* Rotating gradient ring (masked to a border), layered above image */}
      <motion.div
        aria-hidden
        className={`pointer-events-none absolute -inset-1 z-10 rounded-2xl`}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
        style={{
          background:
            "conic-gradient(from 0deg at 50% 50%, rgba(124,58,237,.35), rgba(6,182,212,.35), rgba(59,130,246,.35), transparent 70%)",
          maskImage: "radial-gradient(circle, transparent 60%, black 72%)",
          WebkitMaskImage: "radial-gradient(circle, transparent 60%, black 72%)",
        }}
      />

      {/* Gentle moving highlight */}
      <motion.div
        aria-hidden
        className={`absolute inset-0 ${rounded} overflow-hidden`}
      >
        <motion.div
          className="absolute -top-1/3 -left-1/3 h-2/3 w-2/3 rotate-45 bg-gradient-to-tr from-white/16 to-transparent"
          animate={{ x: [0, 90, 0], y: [0, 50, 0] }}
          transition={{ duration: 10, ease: "easeInOut", repeat: Infinity }}
        />
      </motion.div>
    </div>
  );
}
