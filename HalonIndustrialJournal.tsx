// File: components/home/HalonIndustrialJournal.tsx
const chapters = [
  {
    n: "01",
    label: "Hazard Appears",
    title: "Every fire-safety story starts before the flame.",
    text: "A facility is not protected because it owns a product. It is protected when risk is understood, pressure is ready, access is clear, and the right response layer is already in place.",
    plate: "Risk Mapping",
    plateText: "Factories, warehouses, commercial buildings, and residential environments each require different protection logic.",
  },
  {
    n: "02",
    label: "System Responds",
    title: "The response is a chain, not a single object.",
    text: "Extinguishers, dry chemical powder, foam concentrates, pumps, suppression systems, cabinets, valves, hoses, and gauges operate as one safety chain.",
    plate: "Response Chain",
    plateText: "The product range becomes meaningful when it is presented as a connected industrial system.",
  },
  {
    n: "03",
    label: "Protection Holds",
    title: "A serious brand must make reliability visible.",
    text: "The website should communicate control, inspection, manufacturing discipline, certification, and long-term product stability without looking like a generic fire template.",
    plate: "Certified Control",
    plateText: "Industrial graphics, safety lines, issue-style content, and technical modules create trust.",
  },
];

export default function HalonIndustrialJournal() {
  return (
    <section className="halon-journal">
      <div className="journal-hero">
        <div>
          <p className="journal-label">Vol. 01 · Halon Industrial Journal</p>

          <h2 className="journal-title">
            From <em>hazard</em> to control.
          </h2>

          <p className="journal-lead">
            This section changes the website from a collection of blocks into a
            real fire-protection story: risk, response, product systems,
            certification, and client action.
          </p>

          <div className="final-actions">
            <a href="/our-products" className="final-btn">
              Explore Systems
            </a>
            <a href="/contact-us" className="final-btn secondary">
              Request Protection
            </a>
          </div>
        </div>

        <div className="journal-machine">
          <div className="journal-scan" />

          <div className="journal-orbit o1" />
          <div className="journal-orbit o2" />
          <div className="journal-orbit o3" />

          <div className="journal-flow f1" />
          <div className="journal-flow f2" />
          <div className="journal-flow f3" />
          <div className="journal-flow f4" />

          <div className="journal-core">
            <span>Protection Story</span>
          </div>

          <div className="journal-node n1">
            <b>Risk</b>
            <small>Identify the facility danger layer.</small>
          </div>

          <div className="journal-node n2">
            <b>Response</b>
            <small>Select the correct fire-control system.</small>
          </div>

          <div className="journal-node n3">
            <b>Products</b>
            <small>Connect extinguishers, pumps, foam, cabinets.</small>
          </div>

          <div className="journal-node n4">
            <b>Proof</b>
            <small>Support trust with ISO and reliability.</small>
          </div>
        </div>
      </div>

      <div className="journal-meta-strip">
        <div className="journal-meta-item">
          <span>Issue Focus</span>
          <strong>Industrial fire protection</strong>
          <small>Not a product catalog. A safety system narrative.</small>
        </div>

        <div className="journal-meta-item">
          <span>Scene 01</span>
          <strong>Risk appears</strong>
          <small>Before the flame, the facility needs readiness.</small>
        </div>

        <div className="journal-meta-item">
          <span>Scene 02</span>
          <strong>System reacts</strong>
          <small>Extinguishers, foam, pumps, and suppression.</small>
        </div>

        <div className="journal-meta-item">
          <span>Scene 03</span>
          <strong>Protection holds</strong>
          <small>Certification, stability, and industrial trust.</small>
        </div>

        <div className="journal-meta-item">
          <span>Scene 04</span>
          <strong>Client acts</strong>
          <small>Quote request, agency form, product category path.</small>
        </div>
      </div>

      <div className="journal-chapters">
        {chapters.map((chapter) => (
          <article key={chapter.n} className="journal-chapter">
            <div className="journal-chapter-copy">
              <p className="journal-label">{chapter.label}</p>
              <div className="journal-chapter-num">{chapter.n}</div>
              <h3 className="journal-chapter-title">{chapter.title}</h3>
              <p className="journal-chapter-text">{chapter.text}</p>
            </div>

            <div className="journal-plate">
              <div className="journal-scan" />
              <div className="journal-plate-mark" />

              <div className="journal-node n1">
                <b>Assess</b>
                <small>Understand the environment.</small>
              </div>

              <div className="journal-node n2">
                <b>Equip</b>
                <small>Prepare the correct product layer.</small>
              </div>

              <div className="journal-node n3">
                <b>Control</b>
                <small>Support fire response readiness.</small>
              </div>

              <div className="journal-node n4">
                <b>Protect</b>
                <small>Reduce operational risk.</small>
              </div>

              <div className="journal-plate-title">
                <b>{chapter.plate}</b>
                <span>{chapter.plateText}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="journal-proof">
        <div className="journal-proof-item">
          <strong>ISO</strong>
          <span>9001 Quality Management</span>
        </div>

        <div className="journal-proof-item">
          <strong>ISO</strong>
          <span>14001 Environmental Management</span>
        </div>

        <div className="journal-proof-item">
          <strong>ISO</strong>
          <span>45001 Health & Safety</span>
        </div>

        <div className="journal-proof-item">
          <strong>11+</strong>
          <span>Product families prepared for catalog growth</span>
        </div>
      </div>
    </section>
  );
}
