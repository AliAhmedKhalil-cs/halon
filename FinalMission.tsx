// File: components/home/FinalMission.tsx
const values = [
  {
    title: "Quality",
    text: "Consistent product standards and controlled manufacturing processes.",
  },
  {
    title: "Integrity",
    text: "Clear B2B communication and reliable long-term partnerships.",
  },
  {
    title: "Technology",
    text: "Modern fire protection thinking with industrial execution.",
  },
  {
    title: "Safety",
    text: "Solutions focused on reducing fire risk and protecting lives.",
  },
];

export default function FinalMission() {
  return (
    <section className="final-section final-mission">
      <p className="final-eyebrow">Engineering Safety With Precision</p>

      <div className="final-mission-layout">
        <h2 className="final-grid-title">
          Built around quality, safety, and industrial discipline.
        </h2>

        <p className="final-mission-text">
          <span>
            At Halon Group, we contribute to a safer world by providing premium
            quality firefighting and insulating solutions. We focus on customer
            satisfaction, hard work, integrity, and innovative technology to
            create lasting value.
          </span>
        </p>
      </div>

      <div className="final-values">
        {values.map((item) => (
          <article key={item.title} className="final-value">
            <strong>{item.title}</strong>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
