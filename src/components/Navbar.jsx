import { useCallback, useEffect, useRef, useState } from 'react'
import hybotronLogo from '../assets/optimized/hybotron_logo.webp'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/technologies', label: 'Technologies' },
  { href: '/products', label: 'Products' },
  { href: '/research', label: 'Research' }
  // Temporarily hidden until a Blog page exists:
  // { href: '/blog', label: 'Blog' }
]

// Page regions that must not be reachable while the mobile menu is open
const BACKGROUND_SELECTORS = ['.skip-link', '#main', '.site-footer']

const FOCUSABLE = 'a[href], button:not([disabled])'

export default function Navbar({ currentPath }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)

  // Close the menu and (by default) return focus to the menu button
  const closeMenu = useCallback((returnFocus = true) => {
    setOpen(false)
    if (returnFocus) toggleRef.current?.focus()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const header = headerRef.current
    const background = BACKGROUND_SELECTORS
      .map((selector) => document.querySelector(selector))
      .filter(Boolean)

    // Make the rest of the page unreachable by keyboard / assistive tech
    background.forEach((element) => {
      element.inert = true
    })
    document.body.style.overflow = 'hidden'

    // Focus stays on the menu button (now "Close menu"); Tab moves into the menu links.

    const getFocusable = () =>
      [...header.querySelectorAll(FOCUSABLE)].filter((element) => element.getClientRects().length > 0)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu()
        return
      }

      if (event.key !== 'Tab') return

      // Keep Tab / Shift+Tab cycling inside the header (logo, menu button, menu links)
      const items = getFocusable()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const current = document.activeElement

      if (!header.contains(current)) {
        event.preventDefault()
        first.focus()
      } else if (event.shiftKey && current === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && current === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const onResize = () => {
      if (window.innerWidth > 900) closeMenu(false)
    }

    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
      background.forEach((element) => {
        element.inert = false
      })
      document.body.style.overflow = ''
    }
  }, [open, closeMenu])

  return (
    <header
      ref={headerRef}
      className={`site-nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}
    >
      <div className="container site-nav-inner">
        <a href="/" className="site-nav-brand" aria-label="Hybotron home">
          <img src={hybotronLogo} alt="Hybotron" width="44" height="44" />
          <span>HYBOTRON</span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="site-nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => (open ? closeMenu() : setOpen(true))}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="site-nav-menu" className="site-nav-links" aria-label="Main">
          {navLinks.map((link) => {
            const active = link.href === currentPath
            return (
              <a
                key={link.label}
                href={link.href}
                className={active ? 'active' : undefined}
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  if (open) closeMenu()
                }}
              >
                {link.label}
              </a>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
