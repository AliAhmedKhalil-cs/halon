// File: components/shared/CinematicStory.tsx
export type CinematicStoryPanel = {
  number: string;
  className?: string;
  kicker: string;
  title: string;
  text: string;
  core: string;
  modules: [string, string][];
  bottomLeft?: [string, string];
  bottomRight?: [string, string];
};

type CinematicStoryProps = {
  panels: CinematicStoryPanel[];
};

export default function CinematicStory({ panels }: CinematicStoryProps) {
  return (
    <section className="halon-scroll-story">
      {panels.map((panel) => (
        <article
          key={panel.number}
          className={`story-panel ${panel.className ?? ""}`}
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
                  <strong>{panel.bottomLeft?.[0] ?? "Fire Hardware"}</strong>
                  <span>{panel.bottomLeft?.[1] ?? "Industrial product layer"}</span>
                </div>

                <div className="story-product-mini">
                  <strong>{panel.bottomRight?.[0] ?? "Safety Systems"}</strong>
                  <span>{panel.bottomRight?.[1] ?? "Certified protection logic"}</span>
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
