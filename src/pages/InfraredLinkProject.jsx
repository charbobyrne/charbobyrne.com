import { Link } from "react-router-dom";

export default function InfraredLinkProject() {
  return (
    <section style={{ paddingTop: 14 }}>
      <div className="kicker">ECE:3410 · Electronic Circuits Term Project</div>
      <h1 style={{ fontSize: 42, margin: "12px 0 10px" }}>Infrared Transmitter and Receiver</h1>
      <p className="sub">
        A handheld infrared transmitter and an analog receiver that turns on a DC motor when the
        button is pressed. We later modified the circuit for the class range competition and took
        2nd place at 180 ft.
      </p>

      <div className="tagRow heroTags" aria-label="Project topics">
        <span>Analog Circuits</span><span>Infrared</span><span>555 Timer</span>
        <span>Op-Amps</span><span>Tuned Amplifier</span>
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
        <a className="btn" href="#circuits">View Circuits</a>
        <a className="btn" href="#schematics">View Diagrams</a>
        <a className="btn" href="#competition">View Competition Result</a>
      </div>

      <div className="aiMetrics" aria-label="Project results">
        <div><strong>180 ft</strong><span>range reached indoors</span></div>
        <div><strong>2nd place</strong><span>in the class range competition</span></div>
        <div><strong>16 ft</strong><span>minimum range in the original assignment</span></div>
      </div>

      <div id="competition" className="card caseStudyPanel">
        <div className="kicker">Class Competition</div>
        <h2>2nd place at 180 ft</h2>
        <p className="artifactNote">
          Our original circuit met all criteria of the final submission. We then modified that
          circuit to compete for the longest range in the class. It reached 180 ft in indoor
          testing and earned 2nd place.
        </p>
      </div>

      <div className="card caseStudyPanel">
        <div className="kicker">Signal Path</div>
        <h2>From button press to motor</h2>
        <div className="iotPipeline" aria-label="Infrared link signal path">
          <span>Button</span>
          <span>555 oscillator</span>
          <span>IR LEDs</span>
          <span>Photodetector</span>
          <span>Tuned amplifier</span>
          <span>Peak detector</span>
          <span>Motor switch</span>
        </div>
        <p className="artifactNote">
          The transmitter pulses its light at about 31 kHz instead of leaving it on. The receiver
          amplifies signals near that frequency, which helps separate the transmitter from sunlight
          and room lighting.
        </p>
      </div>

      <div id="circuits" className="card caseStudyPanel">
        <div className="kicker">Finished Circuits</div>
        <h2>Transmitter and receiver</h2>
        <div className="grid cols-2 artifactGrid">
          <figure className="artifactFigure">
            <img className="umlDiagram" src="/assets/ir-link/transmitter.jpg" alt="Infrared transmitter on a breadboard with a 9 V battery, two infrared LEDs, two 8-pin chips, and a pushbutton" />
            <figcaption>Transmitter, powered by a 9 V battery.</figcaption>
          </figure>
          <figure className="artifactFigure">
            <img className="umlDiagram" src="/assets/ir-link/receiver.jpg" alt="Infrared receiver on a breadboard with photodetectors at one end, op-amps, a large inductor, and output components" />
            <figcaption>Receiver, with the photodetectors at one end of the board.</figcaption>
          </figure>
        </div>
      </div>

      <div id="schematics" className="card caseStudyPanel">
        <div className="kicker">Original Circuit Diagrams</div>
        <h2>The design we started from</h2>
        <p className="artifactNote">
          These diagrams show the original circuits, before the competition changes. Select a
          diagram to open it at full size.
        </p>
        <figure className="artifactFigure">
          <a href="/assets/ir-link/transmitter-schematic.svg" target="_blank" rel="noreferrer">
            <img className="umlDiagram schematicDiagram" src="/assets/ir-link/transmitter-schematic.svg" alt="Transmitter schematic: a 9 V battery and push button power a TLC555 timer, which drives an infrared LED through a TC4428 driver and a 68 ohm resistor" />
          </a>
          <figcaption>Transmitter: a 555 timer drives the infrared LED through a TC4428 driver.</figcaption>
        </figure>
        <figure className="artifactFigure" style={{ marginTop: 22 }}>
          <a href="/assets/ir-link/receiver-schematic.svg" target="_blank" rel="noreferrer">
            <img className="umlDiagram schematicDiagram" src="/assets/ir-link/receiver-schematic.svg" alt="Receiver schematic: photodiode amplifier, tuned transistor amplifier, attenuator and buffer, clamp and peak detector, then a MOSFET and relay switching a 12 V motor" />
          </a>
          <figcaption>
            Receiver: the two rows connect at point A. Op-amp power connections and supply
            capacitors are not shown. *Calculated design values.
          </figcaption>
        </figure>
        <p className="artifactNote" style={{ marginTop: 16 }}>
          Redrawn from the ECE:3410 IR Link Labs design by A. Kruger, with our component values.
        </p>
      </div>

      <div className="grid cols-2" style={{ marginTop: 18 }}>
        <div className="card" style={{ padding: 18 }}>
          <div className="kicker">Transmitter</div>
          <ul className="caseStudyList">
            <li>A 555 timer sets the pulse frequency and duty cycle.</li>
            <li>Our first version measured 30.9 kHz at a 61.2% duty cycle, against calculated values of 31.3 kHz and 60.9%.</li>
            <li>A later version runs at a calculated 32 kHz, with an inverting driver producing shorter pulses.</li>
            <li>It drives two infrared LEDs in series, which also makes the transmitter easier to aim.</li>
          </ul>
        </div>

        <div className="card" style={{ padding: 18 }}>
          <div className="kicker">Receiver</div>
          <ul className="caseStudyList">
            <li>A transimpedance amplifier converts the small photodetector current into a voltage.</li>
            <li>A transistor amplifier tuned with a 33 mH inductor and 820 pF capacitor peaks near 30.6 kHz.</li>
            <li>A clamp and peak detector turn the received pulses into a steady control voltage.</li>
            <li>A MOSFET and solid-state relay switch the 12 V motor, with a diode to absorb its kickback.</li>
          </ul>
        </div>
      </div>

      <div className="card caseStudyPanel">
        <div className="kicker">Measurements</div>
        <h2>Why range is difficult</h2>
        <p className="artifactNote">
          In early lab tests, the first receiver stage gave 498 mV peak to peak at 1 ft but only
          10 mV at 7 ft. The tuned amplifier recovered much of that loss. With the transmitter 8 ft
          away, it raised a 15.7 mV signal to 237 mV, a gain of about 15.
        </p>
        <p className="artifactNote">
          These readings were taken during development, before the competition changes.
        </p>
      </div>

      <div className="card caseStudyPanel">
        <div className="kicker">Project Context</div>
        <p className="artifactNote">
          Two-person term project for ECE:3410 Electronic Circuits at the University of Iowa, Fall 2026.
        </p>
      </div>

      <Link className="btn backLink" to="/projects/electrical">Back to Electrical Engineering projects</Link>
    </section>
  );
}
