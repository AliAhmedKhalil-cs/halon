// File: components/home/HalonDirectedStory.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const scenes = [
  {
    step: "00 / Threat",
    title: "A hazard appears before the fire is visible.",
    text: "The story starts with risk. A facility needs detection, access, pressure readiness, and the right fire response layer before the emergency begins.",
    core: "Risk Layer",
    nodes: [
      ["Heat", "Early danger signal."],
      ["Access", "Equipment must be reachable."],
      ["Pressure", "Systems must be ready."],
      ["Response", "Action must be immediate."],
    ],
  },
  {
    step: "01 / Response",
    title: "The safety system starts moving as one chain.",
    text: "Extinguishers, dry chemical powder, foam concentrates, pumps, cabinets, valves, hoses, and gauges operate together as one connected protection network.",
    core: "Response Chain",
    nodes: [
      ["Extinguishers", "Portable response."],
      ["Foam", "Liquid hazard control."],
      ["Pumps", "Pressure infrastructure."],
      ["Cabinets", "Organized equipment access."],
    ],
  },
  {
    step: "02 / Control",
    title: "The facility shifts from danger to controlled protection.",
    text: "A premium Halon website should show the system logic: products are not random cards, they are layers of industrial control.",
    core: "Control System",
    nodes: [
      ["Factory", "Industrial spaces."],
      ["Warehouse", "Storage protection."],
      ["Commercial", "Building readiness."],
      ["Residential", "Accessible safety."],
    ],
  },
  {
    step: "03 / Proof",
    title: "Certification turns the story into trust.",
    text: "ISO 9001, ISO 14001, ISO 45001, manufacturing reliability, and product stability complete the message: Extinguishing Fire. Protecting Lives.",
    core: "Certified",
    nodes: [
      ["ISO 9001", "Quality management."],
      ["ISO 14001", "Environment."],
      ["ISO 45001", "Health and safety."],
      ["Halon", "Industrial trust."],
    ],
  },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export default function HalonDirectedStory() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const current = clamp(-rect.top / Math.max(total, 1), 0, 1);
      setProgress(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeIndex = Math.min(scenes.length - 1, Math.floor(progress * scenes.length));
  const scene = scenes[activeIndex];

  const style = useMemo(
    () => ({
      "--p": progress.toFixed(4),
    } as React.CSSProperties),
    [progress]
  );

  return (
    <section ref={sectionRef} className="director-story" style={style}>
      <div className="director-sticky">
        <div className="director-index">
          {String(activeIndex).padStart(2, "0")}
        </div>

        <div className="director-copy">
          <p className="director-step">{scene.step}</p>
          <h2 className="director-title">{scene.title}</h2>
          <p className="director-text">{scene.text}</p>

          <div className="director-progress">
            <span />
          </div>
        </div>

        <div className="director-stage">
          <div className="director-scan" />

          <div className="director-orbit one" />
          <div className="director-orbit two" />
          <div className="director-orbit three" />

          <div className="director-flow f1" />
          <div className="director-flow f2" />
          <div className="director-flow f3" />
          <div className="director-flow f4" />

          <div className="director-core">
            <span>{scene.core}</span>
          </div>

          <img
            src="/images/fire-extinguisher.svg"
            alt="Halon fire extinguisher visual"
            className="director-product"
          />

          <div className="director-node a">
            <b>{scene.nodes[0][0]}</b>
            <small>{scene.nodes[0][1]}</small>
          </div>

          <div className="director-node b">
            <b>{scene.nodes[1][0]}</b>
            <small>{scene.nodes[1][1]}</small>
          </div>

          <div className="director-node c">
            <b>{scene.nodes[2][0]}</b>
            <small>{scene.nodes[2][1]}</small>
          </div>

          <div className="director-node d">
            <b>{scene.nodes[3][0]}</b>
            <small>{scene.nodes[3][1]}</small>
          </div>

          <div className="story-hazard" />
        </div>
      </div>

      <div className="director-rail">
        {scenes.map((_, index) => (
          <span key={index} className={index === activeIndex ? "active" : ""} />
        ))}
      </div>
    </section>
  );
}
