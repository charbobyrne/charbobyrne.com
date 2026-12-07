const HOBBIES = [
  {
    title: "NFL Visuals",
    href: "https://football.charlesbobyrne.com",
    desc:
      "An NFL playoff predictor and season visualizer: live standings with real NFL tiebreakers, clinching scenarios, an interactive bracket, live Game Day scores, fantasy and pick'em help, and season leaders. Built with React + TypeScript on nflverse and ESPN data, refreshed automatically.",
    tags: ["React", "TypeScript", "Vite", "GitHub Actions", "Data visualization"],
    source: "https://github.com/charbobyrne/NFLVisuals",
  },
];

export default function Hobbies() {
  return (
    <section style={{ paddingTop: 26 }}>
      <h1 className="h1">Hobbies</h1>

      <p className="sub" style={{ maxWidth: 640 }}>
        Side projects I build for fun outside of coursework. Each one opens as its own site.
      </p>

      <div className="grid cols-3" style={{ marginTop: 28 }}>
        {HOBBIES.map((h) => (
          <div key={h.title} className="card projectCard">
            <a className="projectCardLink" href={h.href} target="_blank" rel="noreferrer">
              <div className="projectCardTop">
                <h3 className="projectCardTitle">{h.title}</h3>
                <div className="projectCardArrow">↗</div>
              </div>
              <div className="projectCardDesc">{h.desc}</div>
            </a>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 14 }}>
              {h.tags.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: 12,
                    padding: "3px 9px",
                    borderRadius: 999,
                    border: "1px solid rgba(255,255,255,0.14)",
                    color: "rgba(255,255,255,0.75)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <a className="btn" href={h.href} target="_blank" rel="noreferrer">
                Open site
              </a>
              <a className="btn" href={h.source} target="_blank" rel="noreferrer">
                Source code
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
