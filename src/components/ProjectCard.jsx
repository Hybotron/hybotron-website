/** Project / product summary card with image, description and technology chips. */
export default function ProjectCard({ project, delay = 0 }) {
  const technologies = project.technologies
    .split('•')
    .map((item) => item.trim())
    .filter(Boolean)

  return (
    <article
      className="project-tile"
      data-reveal
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      <div className={`project-tile-media ${project.fit === 'contain' ? 'is-contain' : ''}`}>
        <img
          src={project.image}
          alt={project.title}
          width="640"
          height="360"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="project-tile-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="project-tile-tech">
          <strong>Technologies</strong>
          <ul className="chips">
            {technologies.map((tech) => (
              <li className="chip" key={tech}>
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
