// File: components/ui/AnimatedText.tsx
"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export default function AnimatedText({ text, className }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.86", "end 0.28"],
  });

  const characters = text.split("");

  return (
    <p
      ref={ref}
      className={cn(
        "relative max-w-5xl font-kumbh text-3xl font-semibold leading-[1.18] tracking-[-0.055em] text-white md:text-6xl",
        className
      )}
    >
      {characters.map((character, index) => {
        const start = index / characters.length;
        const end = Math.min(start + 0.12, 1);
        const opacity = useTransform(scrollYProgress, [start, end], [0.16, 1]);
        const y = useTransform(scrollYProgress, [start, end], [12, 0]);

        return (
          <motion.span
            key={`${character}-${index}`}
            style={{ opacity, y }}
            className="inline-block"
          >
            {character === " " ? "\u00A0" : character}
          </motion.span>
        );
      })}
    </p>
  );
}
