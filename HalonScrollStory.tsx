// File: components/home/HalonScrollStory.tsx
const panels = [
  {
    number: "01",
    className: "",
    kicker: "Risk Detection",
    title: "Before fire spreads, the system must read the risk.",
    text: "A serious fire-protection website should feel like a safety system. The first layer is detection, pressure readiness, and technical control.",
    core: "Risk Control",
    modules: [
      ["Detection", "Facility risk and readiness."],
      ["Pressure", "Gauges, pumps, and control."],
      ["Inspection", "Prepared maintenance logic."],
      ["Response", "Fast safety action."],
    ],
  },
  {
    number: "02",
    className: "panel-two",
    kicker: "Suppression Network",
    title: "Extinguishers, foam, pumps, and systems move as one network.",
    text: "Halon Group should not look like a product list. It should look like a complete industrial protection architecture.",
    core: "Suppression",
    modules: [
      ["Extinguish", "Portable and industrial units."],
      ["Foam", "Liquid hazard response."],
      ["Pumps", "Infrastructure pressure."],
      ["Systems", "Integrated protection."],
    ],
  },
  {
    number: "03",
    className: "panel-three",
    kicker: "Industrial Facility",
    title: "Built for factories, warehouses, and critical environments.",
    text: "The visual system must communicate manufacturing, industrial reliability, and certified B2B safety standards.",
    core: "Facility",
    modules: [
      ["Factory", "Industrial environments."],
      ["Warehouse", "Operational readiness."],
      ["Commercial", "Building protection."],
      ["Critical", "High-risk spaces."],
    ],
  },
  {
    number: "04",
    className: "panel-four",
    kicker: "Certified Protection",
    title: "Extinguishing fire. Protecting lives.",
    text: "The final message is clear: certified products, serious systems, and a premium industrial brand experience.",
    core: "Certified",
    modules: [
      ["ISO 9001", "Quality management."],
      ["ISO 14001", "Environmental systems."],
      ["ISO 45001", "Health and safety."],
      ["Halon", "Protection network."],
    ],
  },
];

export default function HalonScrollStory() {
  return (
    <section className="halon-scroll-story">
      {panels.map((panel) => (
        <article
          key={panel.number}
          className={`story-panel ${panel.className}`}
        >
          <div className="story-big-number">{panel.number}</div>

          <div className="story-inner">
            <div className="story-copy">
              <p className="story-kicker">{panel.kicker}</p>
              <h2 className="story-title">{panel.title}</h2>
              <p className="story-text">{panel.text}</p>
            </div>

            <div className="story-visual">
              <div className="story-orbit one" />
              <div className="story-orbit two" />
              <div className="story-orbit three" />

              <div className="story-flow f1" />
              <div className="story-flow f2" />
              <div className="story-flow f3" />
              <div className="story-flow f4" />

              <div className="story-core">
                <span>{panel.core}</span>
              </div>

              <div className="story-module a">
                <b>{panel.modules[0][0]}</b>
                <small>{panel.modules[0][1]}</small>
              </div>

              <div className="story-module b">
                <b>{panel.modules[1][0]}</b>
                <small>{panel.modules[1][1]}</small>
              </div>

              <div className="story-module c">
                <b>{panel.modules[2][0]}</b>
                <small>{panel.modules[2][1]}</small>
              </div>

              <div className="story-module d">
                <b>{panel.modules[3][0]}</b>
                <small>{panel.modules[3][1]}</small>
              </div>

              <div className="story-product-strip">
                <div className="story-product-mini">
                  <strong>Fire Hardware</strong>
                  <span>Extinguishers, cabinets, valves, hoses</span>
                </div>
                <div className="story-product-mini">
                  <strong>Safety Systems</strong>
                  <span>Foam, powder, pumps, suppression</span>
                </div>
              </div>

              <div className="story-hazard" />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
