// File: components/home/CinematicBreak.tsx
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicBreak() {
  const ref = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = ref.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".break-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            end: "bottom 55%",
            scrub: 1,
          },
        }
      );

      gsap.from(".break-word", {
        y: 100,
        opacity: 0,
        filter: "blur(14px)",
        stagger: 0.12,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 55%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-t border-white/10 bg-[#121212] py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(250,214,18,0.14),transparent_36%)]" />

      <div className="industrial-container relative z-10">
        <SectionLabel>Fire Control Philosophy</SectionLabel>

        <div className="mt-12 h-px w-full overflow-hidden bg-white/10">
          <div className="break-line h-px origin-left bg-[#fad612]" />
        </div>

        <h2 className="mt-14 max-w-6xl font-kumbh text-5xl font-semibold leading-[0.95] tracking-[-0.07em] md:text-8xl">
          {["Extinguishing", "Fire.", "Protecting", "Lives."].map((word) => (
            <span key={word} className="break-word mr-[0.18em] inline-block">
              {word}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
