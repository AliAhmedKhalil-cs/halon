// File: components/home/ProductLineup.tsx
import Link from "next/link";
import { ArrowUpRight, Flame, Gauge, ShieldCheck } from "lucide-react";
import LiquidGlass from "@/components/ui/LiquidGlass";
import SectionLabel from "@/components/ui/SectionLabel";
import { productCategories } from "@/lib/data/products";

export default function ProductLineup() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#090909] py-28">
      <div className="motion-orb left-[-180px] top-16 h-[460px] w-[460px] bg-[#fad612]/18" />
      <div className="motion-orb second bottom-[-180px] right-[-140px] h-[520px] w-[520px] bg-[#c9251c]/22" />

      <div className="absolute inset-0 technical-grid opacity-35" />

      <div className="industrial-container relative z-10">
        <div className="mb-14 max-w-5xl">
          <SectionLabel>Halon&apos;s Family</SectionLabel>
          <h2 className="mt-5 font-kumbh text-4xl font-semibold tracking-[-0.06em] md:text-7xl">
            Product systems in motion.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/55">
            Each product family is presented as an active industrial module,
            with visible energy, motion, and system identity.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {productCategories.map((item, index) => (
            <LiquidGlass
              key={item.slug}
              strong={index === 0}
              className="floating-card energy-border group relative min-h-[430px] overflow-hidden rounded-[34px] p-7"
            >
              <div className="visual-sweep" />

              <div className="relative z-10 flex items-start justify-between">
                <span className="font-kumbh text-sm text-[#fad612]">
                  {item.index}
                </span>

                <div className="pulse-icon flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                  {index % 3 === 0 ? (
                    <Flame className="h-5 w-5 text-[#fad612]" />
                  ) : index % 3 === 1 ? (
                    <Gauge className="h-5 w-5 text-[#fad612]" />
                  ) : (
                    <ShieldCheck className="h-5 w-5 text-[#fad612]" />
                  )}
                </div>
              </div>

              <div className="relative z-10 mt-14">
                <p className="font-kumbh text-xs uppercase tracking-[0.24em] text-white/35">
                  Industrial Fire Protection
                </p>

                <h3 className="mt-5 font-kumbh text-4xl font-semibold leading-[0.96] tracking-[-0.06em]">
                  {item.title}
                </h3>

                <p className="mt-8 min-h-[112px] text-sm leading-7 text-white/58">
                  {item.description}
                </p>
              </div>

              <div className="relative z-10 mt-8 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/10 bg-black/20 px-3 py-2 text-[11px] uppercase tracking-[0.16em] text-white/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/product-category/${item.slug}`}
                className="relative z-10 mt-10 inline-flex items-center gap-3 font-kumbh text-xs uppercase tracking-[0.2em] text-[#fad612]"
              >
                View Category
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </LiquidGlass>
          ))}
        </div>
      </div>
    </section>
  );
}
