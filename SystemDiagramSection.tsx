// File: components/home/SystemDiagramSection.tsx
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";
import LiquidGlass from "@/components/ui/LiquidGlass";
import { Flame, Gauge, ShieldCheck, Droplets, Factory } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const nodes = [
  { title: "Detection", icon: Gauge, x: "12%", y: "28%" },
  { title: "Suppression", icon: Flame, x: "38%", y: "16%" },
  { title: "Foam Flow", icon: Droplets, x: "66%", y: "30%" },
  { title: "Factory Line", icon: Factory, x: "22%", y: "70%" },
  { title: "Protection", icon: ShieldCheck, x: "72%", y: "68%" },
];

export default function SystemDiagramSection() {
  const ref = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = ref.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".diagram-node", {
        scale: 0.4,
        opacity: 0,
        y: 50,
        stagger: 0.12,
        duration: 0.9,
        ease: "back.out(1.8)",
        scrollTrigger: {
          trigger: section,
          start: "top 62%",
          once: true,
        },
      });

      gsap.fromTo(
        ".diagram-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.4,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 58%",
            once: true,
          },
        }
      );

      gsap.to(".diagram-node", {
        y: -10,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
        ease: "sine.inOut",
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-white/10 bg-[#0b0b0b] py-28">
      <div className="absolute inset-0 technical-grid opacity-35" />
      <div className="absolute right-[-200px] top-[-120px] h-[540px] w-[540px] rounded-full bg-[#fad612]/10 blur-[150px]" />

      <div className="industrial-container relative z-10 grid gap-14 lg:grid-cols-[0.72fr_1.28fr]">
        <div>
          <SectionLabel>Live Safety System</SectionLabel>
          <h2 className="mt-5 font-kumbh text-4xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl">
            From detection to suppression.
          </h2>
          <p className="mt-7 text-base leading-8 text-white/55">
            بدل ما الموقع يكون كروت فقط، هنا فيه visual system بيوضح فكرة شبكة الحماية:
            detection, pressure, foam, pumps, suppression, and facility protection.
          </p>
        </div>

        <div className="cinematic-stage relative h-[620px] rounded-[44px]">
          <div className="absolute left-[10%] right-[10%] top-1/2 h-px bg-white/10" />
          <div className="absolute left-1/2 top-[12%] bottom-[12%] w-px bg-white/10" />

          <span className="diagram-line absolute left-[18%] top-[33%] h-px w-[260px] origin-left rotate-[-8deg] bg-[#fad612]/65" />
          <span className="diagram-line absolute left-[44%] top-[28%] h-px w-[240px] origin-left rotate-[9deg] bg-[#fad612]/65" />
          <span className="diagram-line absolute left-[25%] top-[62%] h-px w-[260px] origin-left rotate-[-18deg] bg-[#fad612]/65" />
          <span className="diagram-line absolute left-[47%] top-[60%] h-px w-[230px] origin-left rotate-[15deg] bg-[#fad612]/65" />

          {nodes.map((node) => {
            const Icon = node.icon;

            return (
              <LiquidGlass
                key={node.title}
                className="diagram-node absolute z-20 w-[170px] rounded-[24px] p-5"
                style={{
                  left: node.x,
                  top: node.y,
                  transform: "translate(-50%, -50%)",
                } as React.CSSProperties}
              >
                <Icon className="h-7 w-7 text-[#fad612]" />
                <p className="mt-5 font-kumbh text-xl font-semibold tracking-[-0.04em]">
                  {node.title}
                </p>
              </LiquidGlass>
            );
          })}

          <div className="absolute left-1/2 top-1/2 z-10 flex h-44 w-44 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#fad612]/35 bg-[#fad612]/10 shadow-[0_0_80px_rgba(250,214,18,0.15)]">
            <ShieldCheck className="h-16 w-16 text-[#fad612]" />
          </div>
        </div>
      </div>
    </section>
  );
}
