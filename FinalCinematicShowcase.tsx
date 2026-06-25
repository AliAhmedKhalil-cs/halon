// File: components/home/FinalCinematicShowcase.tsx
export default function FinalCinematicShowcase() {
  return (
    <section className="halon-showcase">
      <div className="showcase-layout">
        <div>
          <p className="final-eyebrow">Certified Industrial Protection</p>

          <h2 className="final-grid-title">
            One connected safety architecture.
          </h2>

          <p className="final-text">
            Halon Group products should feel like a complete industrial
            protection system: extinguishers, foam agents, pumps, cabinets,
            accessories, and suppression logic working together inside one
            controlled safety network.
          </p>

          <div className="final-actions">
            <a href="/our-products" className="final-btn">
              View Systems
            </a>
            <a href="/certificates" className="final-btn secondary">
              Certifications
            </a>
          </div>
        </div>

        <div className="showcase-machine">
          <div className="showcase-scan" />
          <div className="showcase-orbit o1" />
          <div className="showcase-orbit o2" />
          <div className="showcase-orbit o3" />

          <div className="showcase-flow f1" />
          <div className="showcase-flow f2" />
          <div className="showcase-flow f3" />
          <div className="showcase-flow f4" />

          <div className="showcase-core">
            <span>Halon Safety Network</span>
          </div>

          <div className="showcase-module m1">
            <b>Extinguish</b>
            <small>Fast-response fire hardware and portable protection.</small>
          </div>

          <div className="showcase-module m2">
            <b>Suppress</b>
            <small>Integrated systems for sensitive and high-risk spaces.</small>
          </div>

          <div className="showcase-module m3">
            <b>Pressure</b>
            <small>Pumps, gauges, valves, and infrastructure support.</small>
          </div>

          <div className="showcase-module m4">
            <b>Control</b>
            <small>Foam agents, cabinets, accessories, and safety readiness.</small>
          </div>

          <div className="hazard-band" />
        </div>
      </div>
    </section>
  );
}
