// File: components/home/FinalCapabilities.tsx
const capabilities = [
  {
    title: "Extinguishing Systems",
    text: "Portable and fixed extinguishing solutions prepared for fast response and reliable fire control.",
    tags: ["Certified", "Fast Response", "Reliable"],
  },
  {
    title: "Foam & Chemical Agents",
    text: "Foam concentrates and dry chemical agents for flammable liquid hazards and industrial risks.",
    tags: ["Foam", "Powder", "Industrial"],
  },
  {
    title: "Fire Pumps",
    text: "Pump systems supporting critical fire protection infrastructure and facility readiness.",
    tags: ["Pumps", "Pressure", "Infrastructure"],
  },
  {
    title: "Accessories & Cabinets",
    text: "Cabinets, hoses, couplings, gauges, valves, and fire-fighting support components.",
    tags: ["Valves", "Hoses", "Cabinets"],
  },
];

export default function FinalCapabilities() {
  return (
    <section className="final-section final-capabilities">
      <p className="final-eyebrow">Fire Protection Capabilities</p>
      <h2 className="final-grid-title">
        A technical safety system, not isolated products.
      </h2>

      <div className="final-capability-layout">
        <div className="final-system-board">
          <div className="final-connection l1" />
          <div className="final-connection l2" />
          <div className="final-connection l3" />
          <div className="final-connection l4" />

          <div className="final-core">
            <span>Halon<br />System</span>
          </div>

          <div className="final-node n1">
            <b>Detection</b>
            <small>Risk readiness and fire response logic.</small>
          </div>

          <div className="final-node n2">
            <b>Pressure</b>
            <small>Pumps, gauges, and operating control.</small>
          </div>

          <div className="final-node n3">
            <b>Suppression</b>
            <small>Extinguishers, agents, and systems.</small>
          </div>

          <div className="final-node n4">
            <b>Facility</b>
            <small>Factory and building protection.</small>
          </div>
        </div>

        <div className="final-cap-grid">
          {capabilities.map((item) => (
            <article key={item.title} className="final-cap-card">
              <b>{item.title}</b>
              <p>{item.text}</p>

              <div className="final-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
