// File: components/home/IndustrialMarquee.tsx
import SectionLabel from "@/components/ui/SectionLabel";

const items = [
  "Fire Extinguishers",
  "Dry Powder",
  "Foam Concentrate",
  "Fire Pumps",
  "Suppression Systems",
  "Cabinets",
  "Fire Valves",
  "Hydrant Systems",
  "Nozzles",
  "Hoses",
  "Couplings",
  "Gauges",
];

export default function IndustrialMarquee() {
  const rowOne = [...items, ...items];
  const rowTwo = [...items].reverse();
  const rowTwoRepeated = [...rowTwo, ...rowTwo];

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#080808] py-24">
      <div className="motion-orb left-[-120px] top-20 h-[420px] w-[420px] bg-[#fad612]/20" />
      <div className="motion-orb second bottom-[-160px] right-[-120px] h-[480px] w-[480px] bg-[#c9251c]/25" />

      <div className="absolute inset-0 technical-grid opacity-30" />

      <div className="industrial-container relative z-10 mb-12">
        <SectionLabel>Industrial Range</SectionLabel>
        <h2 className="mt-5 max-w-4xl font-kumbh text-4xl font-semibold tracking-[-0.055em] md:text-7xl">
          A complete safety ecosystem.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-8 text-white/55">
          A moving product range, built to feel like an active industrial system,
          not a silent product list.
        </p>
      </div>

      <div className="relative z-10 space-y-4">
        <div className="flex w-max gap-4 auto-marquee-left">
          {rowOne.map((item, index) => (
            <div
              key={`top-${item}-${index}`}
              className="energy-border flex h-[160px] w-[360px] shrink-0 items-end border border-white/10 bg-white/[0.04] p-7"
            >
              <p className="font-kumbh text-3xl font-semibold tracking-[-0.045em]">
                {item}
              </p>
            </div>
          ))}
        </div>

        <div className="flex w-max gap-4 auto-marquee-right">
          {rowTwoRepeated.map((item, index) => (
            <div
              key={`bottom-${item}-${index}`}
              className="energy-border flex h-[130px] w-[320px] shrink-0 items-end border border-[#fad612]/25 bg-[#fad612]/[0.055] p-7"
            >
              <p className="font-kumbh text-2xl font-semibold tracking-[-0.045em] text-white/75">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
