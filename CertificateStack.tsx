// File: components/home/CertificateStack.tsx
import { Award, Leaf, ShieldCheck, Factory, Gauge } from "lucide-react";
import LiquidGlass from "@/components/ui/LiquidGlass";
import SectionLabel from "@/components/ui/SectionLabel";

const certificates = [
  {
    title: "ISO 9001",
    subtitle: "Quality Management",
    text: "Quality-first manufacturing and process control for consistent fire-protection products.",
    icon: Award,
  },
  {
    title: "ISO 14001",
    subtitle: "Environmental Management",
    text: "Responsible environmental practices supporting sustainable industrial operations.",
    icon: Leaf,
  },
  {
    title: "ISO 45001",
    subtitle: "Occupational Health & Safety",
    text: "Safety-focused systems built around people, process, and operational risk control.",
    icon: ShieldCheck,
  },
  {
    title: "Manufacturing Reliability",
    subtitle: "Industrial Operations",
    text: "Products prepared for factories, commercial spaces, and demanding environments.",
    icon: Factory,
  },
  {
    title: "Long-Term Stability",
    subtitle: "Product Performance",
    text: "Solutions intended for durable, stable, and reliable fire-protection use.",
    icon: Gauge,
  },
];

export default function CertificateStack() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#0c0c0c] py-28">
      <div className="motion-orb left-[-200px] top-20 h-[520px] w-[520px] bg-[#fad612]/18" />
      <div className="motion-orb second bottom-[-220px] right-[-200px] h-[520px] w-[520px] bg-[#c9251c]/22" />
      <div className="absolute inset-0 technical-grid opacity-30" />

      <div className="industrial-container relative z-10">
        <div className="mb-14 max-w-5xl">
          <SectionLabel>Certified Protection</SectionLabel>
          <h2 className="mt-5 font-kumbh text-4xl font-semibold tracking-[-0.06em] md:text-7xl">
            Standards in active motion.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/55">
            Certifications and reliability principles presented as animated
            safety modules.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-6">
          {certificates.map((item, index) => {
            const Icon = item.icon;

            return (
              <LiquidGlass
                key={item.title}
                strong={index === 0}
                className={`floating-card energy-border relative overflow-hidden rounded-[34px] p-8 ${
                  index <= 2 ? "lg:col-span-2" : "lg:col-span-3"
                }`}
              >
                <div className="visual-sweep" />

                <div className="relative z-10 flex items-start justify-between gap-8">
                  <div>
                    <p className="font-kumbh text-sm text-[#fad612]">
                      0{index + 1}
                    </p>
                    <h3 className="mt-8 font-kumbh text-4xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-5xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#fad612]">
                      {item.subtitle}
                    </p>
                  </div>

                  <Icon className="pulse-icon h-10 w-10 shrink-0 text-[#fad612]" />
                </div>

                <p className="relative z-10 mt-12 max-w-2xl text-sm leading-7 text-white/58">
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
