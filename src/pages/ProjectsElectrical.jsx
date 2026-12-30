import { Link } from "react-router-dom";

export default function ProjectsElectrical() {
  return (
    <section style={{ paddingTop: 14 }}>
      <div className="kicker">Projects</div>
      <h1 style={{ fontSize: 42, margin: "12px 0 10px" }}>Electrical Engineering</h1>
      <p className="sub">
        Embedded systems, circuit design, sensor integration, and hardware-focused
        projects supported by engineering diagrams and test results.
      </p>

      <div className="grid cols-2" style={{ marginTop: 22 }}>
        <Link className="projectCardLink" to="/projects/morsekey">
          <div className="card projectCard">
            <div className="projectCardTop">
              <h3 className="projectCardTitle">MorseKey</h3>
              <div className="projectCardArrow" aria-hidden="true">→</div>
            </div>
            <div className="projectCardDesc">
              An ESP32 Morse code system with a physical key, precisely timed LED output,
              and a live web app for decoding, saving, and sending messages.
            </div>
            <div className="tagRow" aria-label="Categories">
              <span>Full Stack</span><span>Embedded Systems</span>
            </div>
          </div>
        </Link>

        <Link className="projectCardLink" to="/projects/electrical/infrared-link">
          <div className="card projectCard">
            <div className="projectCardTop">
              <h3 className="projectCardTitle">Infrared Transmitter and Receiver</h3>
              <div className="projectCardArrow" aria-hidden="true">→</div>
            </div>
            <div className="projectCardDesc">
              A handheld IR transmitter and analog receiver that switch a motor remotely.
              Reached 180 ft indoors for 2nd place in the class competition.
            </div>
            <div className="tagRow" aria-label="Topics">
              <span>Analog Circuits</span><span>Infrared</span>
            </div>
          </div>
        </Link>

        <Link className="projectCardLink" to="/projects/electrical/web-connected-thermometer">
          <div className="card projectCard">
            <div className="projectCardTop">
              <h3 className="projectCardTitle">Web-Connected Dual-Sensor Thermometer</h3>
              <div className="projectCardArrow" aria-hidden="true">→</div>
            </div>
            <div className="projectCardDesc">
              An ESP32 thermometer with two removable probes, local LCD controls,
              cloud history, remote display commands, and configurable email alerts.
            </div>
          </div>
        </Link>

        <Link className="projectCardLink" to="/projects/electrical/custom-32-bit-processor">
          <div className="card projectCard">
            <div className="projectCardTop">
              <h3 className="projectCardTitle">Custom 32-bit Processor</h3>
              <div className="projectCardArrow" aria-hidden="true">→</div>
            </div>
            <div className="projectCardDesc">
              An educational Verilog CPU developed in three phases, from the ALU and
              register datapath to branching, memory access, and hand-encoded
              machine-code algorithms for sorting and multiplication.
            </div>
          </div>
        </Link>

        <Link className="projectCardLink" to="/projects/electrical/parking-sensor">
          <div className="card projectCard">
            <div className="projectCardTop">
              <h3 className="projectCardTitle">Parking Sensor</h3>
              <div className="projectCardArrow" aria-hidden="true">→</div>
            </div>
            <div className="projectCardDesc">
              An ultrasonic embedded system with filtered distance sensing,
              stable warning states, LED feedback, and adaptive buzzer patterns.
            </div>
          </div>
        </Link>

        <Link className="projectCardLink" to="/projects/electrical/iot-drone-controller">
          <div className="card projectCard">
            <div className="projectCardTop">
              <h3 className="projectCardTitle">IoT Drone Controller</h3>
              <div className="projectCardArrow" aria-hidden="true">→</div>
            </div>
            <div className="projectCardDesc">
              A hand-and-whistle control system connecting wearable sensing,
              edge processing, drone simulation, and cloud telemetry analytics.
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
