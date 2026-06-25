// File: components/home/MissionSection.tsx
import SectionLabel from "@/components/ui/SectionLabel";
import LiquidGlass from "@/components/ui/LiquidGlass";
import AnimatedText from "@/components/ui/AnimatedText";
import { Shield, Factory, Flame, Globe2 } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Quality",
    text: "We treat quality as the cornerstone of fire protection reliability.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    text: "Industrial-grade products built for facilities, factories, and critical spaces.",
  },
  {
    icon: Flame,
    title: "Protection",
    text: "Systems designed to reduce risk, control fire, and protect lives.",
  },
  {
    icon: Globe2,
    title: "Standards",
    text: "A global safety mindset supported by certified management systems.",
  },
];

export default function MissionSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#101010] py-28">
      <div className="absolute inset-0 technical-grid opacity-30" />
      <div className="absolute right-[-220px] top-10 h-[520px] w-[520px] rounded-full bg-[#fad612]/10 blur-[130px]" />
      <div className="absolute bottom-[-260px] left-[-180px] h-[520px] w-[520px] rounded-full bg-[#c9251c]/12 blur-[130px]" />

      <div className="industrial-container relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            <SectionLabel>Mission</SectionLabel>
            <h2 className="mt-5 font-kumbh text-4xl font-semibold tracking-[-0.055em] md:text-6xl">
              Engineering safety with precision.
            </h2>
          </div>

          <AnimatedText text="At Halon Group, we contribute to a safer world by providing premium quality firefighting and insulating solutions, guided by quality, integrity, hard work, customer satisfaction, and innovative technology." />
        </div>

        <div className="mt-20 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {values.map((item) => {
            const Icon = item.icon;

            return (
              <LiquidGlass key={item.title} className="rounded-[28px] p-6">
                <Icon className="h-7 w-7 text-[#fad612]" />
                <h3 className="mt-10 font-kumbh text-2xl font-semibold tracking-[-0.04em]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/55">
                  {item.text}
                </p>
              </LiquidGlass>
            );
          })}
        </div>
      </div>
    </section>
  );
}
