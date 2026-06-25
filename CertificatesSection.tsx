// File: components/home/CertificatesSection.tsx
import { Award, Leaf, ShieldCheck } from "lucide-react";
import LiquidGlass from "@/components/ui/LiquidGlass";
import SectionLabel from "@/components/ui/SectionLabel";

const certificates = [
  {
    title: "ISO 9001",
    label: "Quality Management",
    icon: Award,
    text: "Quality-first manufacturing and process control for consistent fire-protection products.",
  },
  {
    title: "ISO 14001",
    label: "Environmental Management",
    icon: Leaf,
    text: "Responsible environmental practices supporting sustainable industrial operations.",
  },
  {
    title: "ISO 45001",
    label: "Occupational Health & Safety",
    icon: ShieldCheck,
    text: "Safety-focused systems built around people, process, and operational risk control.",
  },
];

export default function CertificatesSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#0f0f0f] py-24">
      <div className="absolute inset-0 technical-grid opacity-40" />

      <div className="industrial-container relative z-10">
        <div className="mb-12 max-w-4xl">
          <SectionLabel>Certified Protection</SectionLabel>
          <h2 className="mt-5 font-kumbh text-4xl font-semibold tracking-[-0.055em] md:text-7xl">
            Built for critical environments.
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {certificates.map((item) => {
            const Icon = item.icon;

            return (
              <LiquidGlass key={item.title} className="rounded-[30px] p-8">
                <Icon className="h-8 w-8 text-[#fad612]" />
                <p className="mt-12 font-kumbh text-5xl font-semibold tracking-[-0.06em]">
                  {item.title}
                </p>
                <p className="mt-3 text-sm uppercase tracking-[0.18em] text-[#fad612]">
                  {item.label}
                </p>
                <p className="mt-8 text-sm leading-7 text-white/55">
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
