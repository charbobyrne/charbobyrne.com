import { Link } from "react-router-dom";

export default function ProjectsSoftwareFullStack() {
  return (
    <section style={{ paddingTop: 14 }}>
      <div className="kicker">Software Design</div>
      <h1 style={{ fontSize: 42, margin: "12px 0 10px" }}>Full Stack</h1>
      <p className="sub">
        Projects that connect a user interface, backend, and database, including links to physical hardware.
      </p>

      <div className="grid cols-2" style={{ marginTop: 22 }}>
        <Link className="projectCardLink" to="/projects/morsekey">
          <div className="card projectCard">
            <div className="projectCardTop">
              <h2 className="projectCardTitle">MorseKey</h2>
              <div className="projectCardArrow" aria-hidden="true">→</div>
            </div>
            <div className="projectCardDesc">
              A web app, backend, and SQLite database that decode, store, and play Morse code
              through an ESP32 in real time.
            </div>
            <div className="tagRow" aria-label="Categories">
              <span>Full Stack</span><span>Embedded Systems</span>
            </div>
          </div>
        </Link>
      </div>

      <Link className="btn backLink" to="/projects/software">Back to software projects</Link>
    </section>
  );
}
