import footerLogo from '../assets/footer_hybotron_logo.png'

const columns = [
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/technologies', label: 'Technologies' },
      { href: '/research', label: 'Research' }
      // Temporarily hidden until a Careers page exists:
      // { href: '/careers', label: 'Careers' }
    ]
  },
  {
    title: 'Solutions',
    links: [
      { href: '/products', label: 'Software' },
      { href: '/products', label: 'Artificial Intelligence' },
      { href: '/products', label: 'Internet of Things' },
      { href: '/products', label: 'Automation' },
      { href: '/products', label: 'UI & UX Design' }
    ]
  },
  {
    title: 'Resources',
    links: [
      // Temporarily hidden until these pages exist:
      // { href: '/blog', label: 'Blog' },
      // { href: '/documents', label: 'Documents' },
      { href: '/research', label: 'Research' },
      { href: '/products', label: 'Projects' }
    ]
  },
  {
    title: 'Contact',
    links: [
      { href: 'mailto:hybotron.in@gmail.com', label: 'Email' },
      { href: 'https://www.linkedin.com/in/hybotron-☆-a559b3424', label: 'LinkedIn', external: true },
      { href: 'https://instagram.com/hybotron?dlrf=MTNodjF0a3Brb2U0dg%3D%3D', label: 'Instagram', external: true },
      { href: 'https://github.com/Hybotron', label: 'GitHub', external: true }
    ]
  }
]

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <a href="/" className="site-footer-logo" aria-label="Hybotron home">
              <img src={footerLogo} alt="Hybotron" width="56" height="56" loading="lazy" />
              <span>HYBOTRON</span>
            </a>
            <p>Protecting Life and the Environment Through Technology.</p>
            <a href="mailto:hybotron.in@gmail.com" className="site-footer-email">
              hybotron.in@gmail.com
            </a>
          </div>

          {columns.map((column) => (
            <div className="site-footer-col" key={column.title}>
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="site-footer-bottom">
          <small>© 2026 Hybotron. All rights reserved.</small>
          <small>Science • Engineering • Innovation</small>
        </div>
      </div>
    </footer>
  )
}
