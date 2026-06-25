// File: components/home/FireExtinguisherModel.tsx
"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import LiquidGlass from "@/components/ui/LiquidGlass";
import { Flame, ShieldCheck, Gauge, Factory } from "lucide-react";

export default function FireExtinguisherModel() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.to(".hero-product", {
        y: -18,
        rotate: 1.2,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".system-line", {
        scaleX: 1.2,
        opacity: 0.2,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        stagger: 0.18,
        ease: "sine.inOut",
      });

      gsap.to(".stage-chip", {
        y: -8,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
        ease: "sine.inOut",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative h-[660px] w-full">
      <div className="cinematic-stage absolute inset-0 rounded-[46px]">
        <div className="fire-wave" />

        <div className="orbit-ring left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2" />
        <div className="orbit-ring left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2" />
        <div className="orbit-ring left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2" />

        <span className="heat-dot left-[20%] top-[22%]" />
        <span className="heat-dot right-[18%] top-[34%]" />
        <span className="heat-dot left-[29%] bottom-[24%]" />

        <span className="system-line left-[8%] top-[30%] w-[190px]" />
        <span className="system-line right-[7%] top-[42%] w-[170px]" />
        <span className="system-line left-[12%] bottom-[28%] w-[220px]" />

        {!imageFailed ? (
          <img
            src="/images/fire-extinguisher.svg"
            alt="Halon Group fire extinguisher"
            onError={() => setImageFailed(true)}
            className="hero-product halon-product-image absolute left-1/2 top-1/2 z-20 h-[560px] w-auto -translate-x-1/2 -translate-y-1/2 object-contain"
          />
        ) : (
          <div className="hero-product absolute left-1/2 top-1/2 z-20 flex h-[420px] w-[280px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[34px] border border-[#fad612]/25 bg-black/35 text-center backdrop-blur-md">
            <div className="px-8">
              <Flame className="mx-auto h-12 w-12 text-[#fad612]" />
              <p className="mt-6 font-kumbh text-2xl font-semibold tracking-[-0.04em]">
                Add Real Product PNG
              </p>
              <p className="mt-4 text-sm leading-7 text-white/55">
                ضع صورة الطفاية الحقيقية هنا:
                <br />
                public/images/fire-extinguisher.svg
              </p>
            </div>
          </div>
        )}

        <LiquidGlass className="stage-chip absolute left-6 top-7 z-30 rounded-[22px] p-5">
          <ShieldCheck className="h-6 w-6 text-[#fad612]" />
          <p className="mt-4 font-kumbh text-xl font-semibold">Certified</p>
          <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/45">
            Fire systems
          </p>
        </LiquidGlass>

        <LiquidGlass className="stage-chip absolute right-6 top-32 z-30 rounded-[22px] p-5">
          <Factory className="h-6 w-6 text-[#fad612]" />
          <p className="mt-4 font-kumbh text-xl font-semibold">Industrial</p>
          <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/45">
            Manufacturing
          </p>
        </LiquidGlass>

        <LiquidGlass className="stage-chip absolute bottom-8 left-8 right-8 z-30 rounded-[24px] p-5">
          <div className="flex items-center justify-between gap-5">
            <div>
              <p className="font-kumbh text-2xl font-semibold tracking-[-0.04em]">
                Fire-ready protection hardware
              </p>
              <p className="mt-2 text-sm text-white/55">
                Real product visual slot with active scanning graphics.
              </p>
            </div>
            <Gauge className="hidden h-9 w-9 text-[#fad612] md:block" />
          </div>
        </LiquidGlass>
      </div>
    </div>
  );
}
