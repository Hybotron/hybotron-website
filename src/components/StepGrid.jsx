/**
 * Numbered process / pipeline row used across pages
 * (About cycle, Technologies deployment, Products pipeline, Research flow).
 *
 * steps: [{ number, title, description, label? }]
 * highlight: number of the step to emphasise (usually the final step)
 */
export default function StepGrid({ steps, highlight, dark = false, columns }) {
  return (
    <ol
      className={`step-grid ${dark ? 'step-grid-dark' : ''}`}
      style={columns ? { '--step-cols': columns } : undefined}
    >
      {steps.map((step, index) => (
        <li
          key={step.number}
          className={`step ${step.number === highlight ? 'step-active' : ''}`}
          data-reveal
          style={{ '--reveal-delay': `${Math.min(index, 6) * 60}ms` }}
        >
          <span className="step-num">{step.label ?? step.number}</span>
          <h3>{step.title}</h3>
          {step.heading && <p className="step-heading">{step.heading}</p>}
          <p>{step.description}</p>
        </li>
      ))}
    </ol>
  )
}
