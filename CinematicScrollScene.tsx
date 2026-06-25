// File: components/home/CinematicScrollScene.tsx
"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Flame, Gauge, ShieldCheck, Factory, AlertTriangle } from "lucide-react";

export default function CinematicScrollScene() {
  const ref = useRef<HTMLElement | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const productX = useTransform(
    scrollYProgress,
    [0, 0.25, 0.55, 0.82, 1],
    ["-26vw", "0vw", "22vw", "-10vw", "0vw"]
  );

  const productY = useTransform(
    scrollYProgress,
    [0, 0.3, 0.65, 1],
    ["12vh", "0vh", "-8vh", "4vh"]
  );

  const productScale = useTransform(
    scrollYProgress,
    [0, 0.22, 0.55, 0.82, 1],
    [0.74, 1.08, 0.88, 1.18, 0.96]
  );

  const productRotate = useTransform(
    scrollYProgress,
    [0, 0.3, 0.65, 1],
    [-10, 0, 8, -3]
  );

  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const gridScale = useTransform(scrollYProgress, [0, 1], [1.15, 0.78]);
  const beamOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  const sceneOneOpacity = useTransform(scrollYProgress, [0, 0.12, 0.28], [0, 1, 0]);
  const sceneTwoOpacity = useTransform(scrollYProgress, [0.28, 0.42, 0.58], [0, 1, 0]);
  const sceneThreeOpacity = useTransform(scrollYProgress, [0.56, 0.7, 0.86], [0, 1, 0]);
  const sceneFourOpacity = useTransform(scrollYProgress, [0.78, 0.9, 1], [0, 1, 1]);

  const titleY = useTransform(scrollYProgress, [0, 1], ["0vh", "-14vh"]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="relative h-[520vh] bg-black">
      <div className="sticky top-0 h-screen overflow-hidden halon-cinematic-bg">
        <motion.div
          style={{ scale: gridScale }}
          className="halon-grid-heavy absolute inset-0 opacity-70"
        />

        <div className="halon-scanline" />

        <motion.div
          style={{ rotate: ringRotate }}
          className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#fad612]/20"
        />

        <motion.div
          style={{ rotate: ringRotate }}
          className="absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/20"
        />

        <motion.div
          style={{ opacity: beamOpacity }}
          className="absolute left-1/2 top-1/2 h-[2px] w-[72vw] -translate-x-1/2 -translate-y-1/2 bg-[linear-gradient(90deg,transparent,rgba(250,214,18,0.9),transparent)] shadow-[0_0_45px_rgba(250,214,18,0.65)]"
        />

        <div className="halon-fire-floor absolute bottom-[-90px] left-0 right-0 h-[260px]" />

        <motion.div
          style={{
            x: productX,
            y: productY,
            scale: productScale,
            rotate: productRotate,
          }}
          className="absolute left-1/2 top-1/2 z-30 flex h-[68vh] w-[34vw] min-w-[300px] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        >
          {!imageFailed ? (
            <img
              src="/images/fire-extinguisher.svg"
              alt="Halon Group fire extinguisher"
              onError={() => setImageFailed(true)}
              className="halon-real-product h-full w-auto object-contain"
            />
          ) : (
            <div className="hud-box flex h-[480px] w-[300px] items-center justify-center rounded-[42px] text-center">
              <div className="px-8">
                <Flame className="mx-auto h-16 w-16 text-[#fad612]" />
                <p className="mt-7 font-kumbh text-3xl font-semibold tracking-[-0.05em]">
                  Product Render Slot
                </p>
                <p className="mt-5 text-sm leading-7 text-white/55">
                  ضع صورة الطفاية الحقيقية:
                  <br />
                  public/images/fire-extinguisher.svg
                </p>
              </div>
            </div>
          )}
        </motion.div>

        <motion.div
          style={{ y: titleY }}
          className="absolute left-8 top-28 z-20 max-w-[560px] md:left-20"
        >
          <p className="font-kumbh text-xs font-semibold uppercase tracking-[0.4em] text-[#fad612]">
            Cinematic Fire System
          </p>
          <h2 className="mt-6 font-kumbh text-5xl font-semibold leading-[0.92] tracking-[-0.07em] text-white md:text-8xl">
            Fire protection in motion.
          </h2>
        </motion.div>

        <motion.div
          style={{ opacity: sceneOneOpacity }}
          className="hud-box absolute bottom-24 left-8 z-40 max-w-[360px] rounded-[28px] p-6 md:left-20"
        >
          <Gauge className="h-8 w-8 text-[#fad612]" />
          <p className="mt-5 font-kumbh text-2xl font-semibold">01 Pressure Check</p>
          <p className="mt-3 text-sm leading-7 text-white/60">
            The system starts with pressure, inspection, safety readiness, and certified hardware.
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: sceneTwoOpacity }}
          className="hud-box absolute right-8 top-28 z-40 max-w-[370px] rounded-[28px] p-6 md:right-20"
        >
          <ShieldCheck className="h-8 w-8 text-[#fad612]" />
          <p className="mt-5 font-kumbh text-2xl font-semibold">02 Protection Layer</p>
          <p className="mt-3 text-sm leading-7 text-white/60">
            Extinguishers, suppression systems, pumps, and accessories work as one safety layer.
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: sceneThreeOpacity }}
          className="hud-box absolute bottom-24 right-8 z-40 max-w-[390px] rounded-[28px] p-6 md:right-20"
        >
          <Factory className="h-8 w-8 text-[#fad612]" />
          <p className="mt-5 font-kumbh text-2xl font-semibold">03 Industrial Facility</p>
          <p className="mt-3 text-sm leading-7 text-white/60">
            Built for factories, warehouses, commercial buildings, and high-risk environments.
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: sceneFourOpacity }}
          className="hud-box absolute left-1/2 top-1/2 z-40 w-[min(720px,calc(100vw-40px))] -translate-x-1/2 -translate-y-1/2 rounded-[34px] p-8 text-center"
        >
          <AlertTriangle className="halon-warning-pulse mx-auto h-12 w-12 text-[#fad612]" />
          <p className="mt-7 font-kumbh text-4xl font-semibold tracking-[-0.06em] md:text-6xl">
            Extinguishing Fire. Protecting Lives.
          </p>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60">
            This is the visual direction: active scanning, product focus, system logic, and scroll-driven movement.
          </p>
        </motion.div>

        <div className="absolute bottom-8 left-8 right-8 z-50 h-px bg-white/15 md:left-20 md:right-20">
          <motion.div
            style={{ scaleX: progressScale }}
            className="h-px origin-left bg-[#fad612] shadow-[0_0_25px_rgba(250,214,18,0.9)]"
          />
        </div>

        <div className="absolute bottom-12 right-8 z-50 font-kumbh text-xs uppercase tracking-[0.28em] text-white/45 md:right-20">
          Scroll to control scene
        </div>
      </div>
    </section>
  );
}
