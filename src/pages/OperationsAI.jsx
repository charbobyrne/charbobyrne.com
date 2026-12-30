import { Link } from "react-router-dom";

export default function OperationsAI() {
  return (
    <section style={{ paddingTop: 14 }}>
      <div className="kicker">Generative AI Project</div>
      <h1 style={{ fontSize: 42, margin: "12px 0 10px" }}>Operations AI</h1>
      <p className="sub">
        A Streamlit app that turns a messy CSV of task durations into a checked input for a
        simulation model. Python does every calculation, three connected AI stages explain and
        critique the results, and a person confirms the setup.
      </p>

      <div className="tagRow heroTags" aria-label="Technologies">
        <span>Python</span><span>Streamlit</span><span>OpenAI API</span><span>SciPy</span>
        <span>Pydantic</span><span>Docker Model Runner</span>
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
        <a
          className="btn"
          href="https://github.com/charbobyrne/Operations_AI_GAIT17"
          target="_blank"
          rel="noreferrer"
        >
          View on GitHub
        </a>
        <a className="btn" href="#interface">View Interface</a>
      </div>

      <div className="aiMetrics" aria-label="Project results">
        <div><strong>297</strong><span>automated tests passing, with no API credits spent</span></div>
        <div><strong>13 / 13</strong><span>messy-data scenarios passed in live runs</span></div>
        <div><strong>$0.023</strong><span>approximate cost of a full three-stage AI run</span></div>
      </div>

      <div className="card caseStudyPanel">
        <div className="kicker">The Problem</div>
        <h2>Simulation studies depend on clean input data</h2>
        <p className="artifactNote">
          Simulating a call center, clinic, or warehouse starts with turning observed task times
          into a probability distribution. Real exports contain blanks, text, negative values, and
          unclear units, and a mistake here carries into every later result.
        </p>
        <p className="artifactNote">
          Asking a general chatbot to do this work risks invented numbers and unsupported
          conclusions. The app follows one rule instead: code calculates, AI explains, and a
          person confirms.
        </p>
      </div>

      <div className="card caseStudyPanel">
        <div className="kicker">Workflow</div>
        <h2>From raw CSV to simulation input</h2>
        <div className="ragPipeline">
          <div><b>AI 1</b><span>Data Analyst</span><small>Suggests the duration column and its unit</small></div>
          <div><b>Person</b><span>Confirm</span><small>Approves the setup and every paid AI call</small></div>
          <div><b>Python</b><span>Calculate</span><small>Cleans rows, computes statistics, and fits four distributions</small></div>
          <div><b>AI 2</b><span>Interpreter</span><small>Explains the results in plain language</small></div>
          <div><b>AI 3</b><span>Critic</span><small>Flags claims the evidence does not support</small></div>
        </div>
        <p className="artifactNote">
          Code then builds the final report, including Arena and NumPy expressions that can be
          pasted into a simulation. It also states which inputs are still missing. A local Qwen3
          model answers follow-up questions about the finished report.
        </p>
      </div>

      <div id="interface" className="card caseStudyPanel">
        <div className="kicker">Interface</div>
        <h2>Exploring a finished report</h2>
        <figure className="artifactFigure">
          <img
            className="umlDiagram"
            src="/assets/operations-ai/distribution-fit.png"
            alt="Histogram of call durations with exponential, gamma, lognormal, and Weibull curves, a cumulative fit chart, and a candidate ranking"
          />
          <figcaption>Four candidate distributions compared against the observed durations.</figcaption>
        </figure>
        <div className="grid cols-2 artifactGrid">
          <figure className="artifactFigure">
            <img
              className="umlDiagram"
              src="/assets/operations-ai/report-cards.png"
              alt="Report cards for the executive view, distribution fit, simulation input, and data quality"
            />
            <figcaption>Report cards summarize the findings and the information still needed.</figcaption>
          </figure>
          <figure className="artifactFigure">
            <img
              className="umlDiagram"
              src="/assets/operations-ai/report-assistant.png"
              alt="Report assistant chat panel open beside the report"
            />
            <figcaption>The report assistant runs on a local model.</figcaption>
          </figure>
        </div>
      </div>

      <div className="card caseStudyPanel">
        <div className="kicker">Keeping AI Grounded</div>
        <h2>Limits enforced in code, not only in prompts</h2>
        <ul className="caseStudyList">
          <li>Every AI reply must match a strict schema, and a reply that fails validation is rejected.</li>
          <li>Code checks flag numbers missing from the evidence, overconfident wording, and invented bottlenecks.</li>
          <li>Each run is capped at three API calls, with a cost estimate shown before approval.</li>
          <li>The models receive computed summaries and at most five sample rows, never the full file.</li>
          <li>If an AI stage fails, the run still finishes with an explanation written by code.</li>
        </ul>
      </div>

      <div className="card caseStudyPanel">
        <div className="kicker">Evaluation</div>
        <h2>Choosing a model with evidence</h2>
        <p className="artifactNote">
          I compared seven OpenAI and Anthropic models across 105 runs using the same prompts,
          schemas, and limits. I chose the cheapest one that completed every run without its Critic
          deleting correct text.
        </p>
        <p className="artifactNote">
          An early feasibility run failed because two reports described a weak fit as if it were
          confirmed. I extended the wording check, kept the pass criteria unchanged, and reran the
          test until it passed.
        </p>
      </div>

      <div className="card caseStudyPanel">
        <div className="kicker">Project Context</div>
        <p className="artifactNote">
          ECE:5230 Generative AI Tools, Fall 2026. I designed, built, tested, and documented the
          project individually, working with AI coding agents under written repository rules. All
          test data is synthetic or public.
        </p>
      </div>

      <Link className="btn backLink" to="/projects/ai">Back to AI projects</Link>
    </section>
  );
}
