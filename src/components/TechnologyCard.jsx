/** Numbered information card used for capability / principle lists. */
export default function TechnologyCard({ number, title, description, dark = false, delay = 0, children }) {
  return (
    <article
      className={`card ${dark ? 'card-dark' : ''}`}
      data-reveal
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {number && <span className="num">{number}</span>}
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {children}
    </article>
  )
}
