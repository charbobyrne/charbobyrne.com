import { Link } from "react-router-dom";

export default function MorseKeyProject() {
  return (
    <section style={{ paddingTop: 14 }}>
      <div className="kicker">ECE 4880 · Senior Design Lab 3</div>
      <h1 style={{ fontSize: 42, margin: "12px 0 10px" }}>MorseKey</h1>
      <p className="sub">
        A two-way Morse code system connecting an ESP32 to a web app. Tap Morse on the board or in
        the browser and it is decoded live. Type a message on the website and the board plays it
        back on an LED.
      </p>

      <div className="tagRow heroTags" aria-label="Project categories and technologies">
        <span>Full Stack</span><span>Embedded Systems</span><span>ESP32</span><span>C</span>
        <span>TypeScript</span><span>SQLite</span>
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
        <a className="btn" href="#architecture">View Architecture</a>
        <a className="btn" href="#measurements">View Measurements</a>
      </div>

      <div id="architecture" className="card caseStudyPanel">
        <div className="kicker">System Architecture</div>
        <h2>One path from button press to browser</h2>
        <div className="iotPipeline" aria-label="MorseKey system data flow">
          <span>ESP32 button + LED</span>
          <span>USB serial bridge</span>
          <span>Backend + SQLite</span>
          <span>Web interface</span>
        </div>
        <ul className="caseStudyList">
          <li><strong>Input:</strong> firmware debounces the button, classifies dots and dashes, and sends events over serial. The backend decodes them and streams live updates to the page.</li>
          <li><strong>Output:</strong> the backend validates and stores the text, then converts it to timed pulses. The board receives the full sequence before playing it.</li>
          <li><strong>Shared logic:</strong> the board and the on-screen Morse key use the same backend decoder.</li>
        </ul>
      </div>

      <div className="grid cols-2" style={{ marginTop: 18 }}>
        <div className="card" style={{ padding: 18 }}>
          <div className="kicker">Embedded Systems</div>
          <ul className="caseStudyList">
            <li>A 20 ms debounce filter rejects button bounce before timing is measured.</li>
            <li>Dash, letter, and word thresholds can be tuned from the website without reflashing the board.</li>
            <li>LED pulses are scheduled in firmware, so browser and USB delays do not change the timing.</li>
            <li>Serial frames carry sequence numbers and checksums, and damaged frames are dropped.</li>
            <li>A watchdog turns the LED off if the host stops communicating.</li>
          </ul>
        </div>

        <div className="card" style={{ padding: 18 }}>
          <div className="kicker">Full Stack</div>
          <ul className="caseStudyList">
            <li>The page shows live decoding, board readiness, saved messages, and playback status.</li>
            <li>SQLite stores incoming and outgoing messages, with a separate record for each playback attempt.</li>
            <li>Queued, received, playing, completed, and interrupted are tracked as distinct states.</li>
            <li>After a USB disconnect, the bridge retries every second and requires a fresh handshake.</li>
            <li>Interrupted messages are never replayed automatically.</li>
          </ul>
        </div>
      </div>

      <div className="card caseStudyPanel">
        <div className="kicker">Web Interface</div>
        <h2>Input, history, and playback on one page</h2>
        <figure className="artifactFigure portraitFigure">
          <img
            className="umlDiagram"
            src="/assets/morsekey/web-interface.jpg"
            alt="MorseKey web page with input timing sliders, a website Morse key, a saved SOS message, and LED output controls"
          />
          <figcaption>
            SOS entered with the website key, saved, and loaded for LED output. Captured during a
            browser test with a simulated board.
          </figcaption>
        </figure>
      </div>

      <div id="measurements" className="card caseStudyPanel">
        <div className="kicker">Testing</div>
        <h2>Output timing checked on an oscilloscope</h2>
        <p className="artifactNote">
          We measured the board&apos;s electrical output while it played a message. A dot measured
          about 190 ms against a 200 ms target, and a dash about 590 ms against 600 ms. These are
          single cursor measurements.
        </p>
        <div className="grid cols-2 artifactGrid">
          <figure className="artifactFigure">
            <img className="umlDiagram" src="/assets/morsekey/scope-dot.jpg" alt="Oscilloscope capture with cursors around a Morse dot" />
            <figcaption>Dot: about 190 ms.</figcaption>
          </figure>
          <figure className="artifactFigure">
            <img className="umlDiagram" src="/assets/morsekey/scope-dash.jpg" alt="Oscilloscope capture with cursors around a Morse dash" />
            <figcaption>Dash: about 590 ms.</figcaption>
          </figure>
        </div>
        <ul className="caseStudyList">
          <li>The last recorded full software run passed 168 automated tests.</li>
          <li>A board simulator could drop, corrupt, or duplicate serial frames to make faults repeatable.</li>
          <li>Merge requests ran through CI on a self-hosted GitLab Runner and needed another developer&apos;s review.</li>
          <li>The finished system passed the course checkoff.</li>
        </ul>
      </div>

      <div className="card caseStudyPanel">
        <div className="kicker">Engineering Iteration</div>
        <h2>Problems found by using it</h2>
        <ul className="caseStudyList">
          <li>Two intended dots were being split into two separate letters, which led to the adjustable timing controls.</li>
          <li>Growing text pushed the on-screen key around mid-press, so the layout now reserves space for it.</li>
          <li>The board ignored serial data because the USB control lines held it in download mode. Releasing them fixed startup.</li>
          <li>Unrecognized patterns now show an error and are skipped instead of adding a question mark to the message.</li>
        </ul>
      </div>

      <div className="card caseStudyPanel">
        <div className="kicker">Project Context</div>
        <p className="artifactNote">
          Built by a three-person team for ECE:4880 Principles of ECE Design, Fall 2026, using
          OpenAI Codex as a development assistant.
        </p>
        <p className="artifactNote">
          My contributions included the repository and CI setup, physical button input, debounce and
          timing controls, the website Morse key, saving incoming messages, invalid-input recovery,
          and leading bench integration.
        </p>
      </div>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link className="btn backLink" to="/projects/electrical">Back to Electrical Engineering projects</Link>
        <Link className="btn backLink" to="/projects/software/full-stack">Back to Full Stack projects</Link>
      </div>
    </section>
  );
}
