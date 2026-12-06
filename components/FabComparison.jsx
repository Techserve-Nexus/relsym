'use client';

import { useState } from 'react';

const stages = [
  {
    id: 'pathfinding',
    label: 'Pathfinding',
    description: 'Screen early options and understand reliability risk before committing to full development.',
    rows: ['degradation', 'lifetime', 'learning'],
  },
  {
    id: 'development',
    label: 'Development',
    description: 'Connect degradation mechanisms to process splits and carry calibrated learning forward.',
    rows: ['degradation', 'lifetime', 'process', 'learning'],
  },
  {
    id: 'production',
    label: 'Production monitoring',
    description: 'Use calibrated physics to interpret monitor data and distinguish process drift from measurement effects.',
    rows: ['degradation', 'lifetime', 'process', 'learning'],
  },
];

const comparisons = [
  {
    id: 'degradation',
    need: 'Understand degradation',
    question: 'What caused the shift?',
    empirical: 'One combined fit; measurement delay left uncorrected.',
    relsym: 'Corrects measurement delay and separates BTI, hot-carrier, off-state, trapping and trap generation.',
    result: 'True root mechanism',
  },
  {
    id: 'lifetime',
    need: 'Predict lifetime',
    question: 'Can short, sparse tests predict lifetime?',
    empirical: 'Extrapolation depends on fit range, risking errors in End-of-Life (EOL), Voltage Acceleration Factor (VAF) and Temperature Activation Energy (EA).',
    relsym: 'Mechanism-specific time, voltage and temperature extrapolation.',
    result: 'Accurate EOL, VAF and EA',
  },
  {
    id: 'process',
    need: 'Close the process loop',
    question: 'Can process changes be diagnosed?',
    empirical: 'Pass/fail only, with no link from process steps to mechanisms—driving avoidable wafer loss.',
    relsym: 'Links process steps and technology splits to sub-mechanisms with physics-guided, ML-assisted feedback.',
    result: 'Root-cause learning, less wafer loss',
  },
  {
    id: 'learning',
    need: 'Carry learning forward',
    question: 'Can one model span the lifecycle?',
    empirical: 'Models rebuilt or retuned at each stage.',
    relsym: 'One calibrated physics model from pathfinding through production monitoring.',
    result: 'Consistent model across stages',
  },
];

export default function FabComparison() {
  const [activeStage, setActiveStage] = useState(stages[0]);

  return (
    <section className="web-section chapter-8 fab-comparison" id="s8">
      <p className="eyebrow fab-comparison-kicker">FAB RELIABILITY, END TO END</p>
      <h2>What Fabs Need — and How RELSYM Delivers</h2>
      <p className="section-lead-box">From empirical fitting to physics-based reliability analytics.</p>
      <p className="section-subdesc">
        A physics-based analysis layer on top of existing measurement, TCAD and EDA flows.
      </p>
      <details className="context-toggle">
        <summary>Engineering context</summary>
        <p>
          RELSYM replaces curve-fitting with physics. Fabs get the true root mechanism, reliable lifetime projections from short tests, and one calibrated model that carries learning from pathfinding all the way to production.
        </p>
      </details>

      <ol className="fab-comparison-flow" aria-label="How RELSYM adds to existing fab workflows">
        <li><span>EXISTING INPUTS</span><strong>Measurement · TCAD · EDA</strong></li>
        <li><span>EMPIRICAL TODAY</span><strong>Fit observed shifts</strong></li>
        <li><span>RELSYM PHYSICS-BASED</span><strong>Separate mechanisms</strong></li>
        <li><span>FAB RESULT</span><strong>Confident decisions</strong></li>
      </ol>

      <div className="fab-comparison-applies">
        <span className="fab-comparison-applies-label">Applies across</span>
        <div className="fab-comparison-stage-list" role="group" aria-label="Select fab lifecycle stage">
          {stages.map((stage) => (
            <button
              aria-pressed={activeStage.id === stage.id}
              className={`fab-comparison-stage${activeStage.id === stage.id ? ' is-active' : ''}`}
              key={stage.id}
              onClick={() => setActiveStage(stage)}
              type="button"
            >
              {stage.label}
            </button>
          ))}
        </div>
        <p className="fab-comparison-stage-description" aria-live="polite">
          <strong>{activeStage.label}:</strong> {activeStage.description}
        </p>
      </div>

      <div className="fab-comparison-table-wrap">
        <table className="fab-comparison-table">
          <thead>
            <tr>
              <th scope="col">Fab need</th>
              <th className="is-empirical" scope="col">Empirical today</th>
              <th className="is-relsym" scope="col">RELSYM physics-based</th>
              <th className="is-result" scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((item) => {
              const isRelevant = activeStage.rows.includes(item.id);
              return (
                <tr className={isRelevant ? 'is-relevant' : ''} key={item.id}>
                  <th scope="row">
                    <span className="fab-comparison-need">{item.need}</span>
                    <span className="fab-comparison-question">{item.question}</span>
                    {isRelevant ? <span className="fab-comparison-relevance">In focus for {activeStage.label}</span> : null}
                  </th>
                  <td className="is-empirical" data-label="Empirical today">{item.empirical}</td>
                  <td className="is-relsym" data-label="RELSYM physics-based">{item.relsym}</td>
                  <td className="is-result" data-label="Result">{item.result}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="fab-comparison-footnote">
        RELSYM is designed around fab workflows—not as another general-purpose TCAD environment.
      </p>
    </section>
  );
}
