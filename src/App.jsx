import { useEffect } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Technologies from './pages/Technologies'
import Products from './pages/Products'
import Research from './pages/Research'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import useReveal from './components/useReveal'

const SITE_URL = 'https://hybotron.pages.dev'

const routes = {
  '/about': { Page: About, title: 'About | Hybotron' },
  '/technologies': { Page: Technologies, title: 'Technologies | Hybotron' },
  '/products': { Page: Products, title: 'Products | Hybotron' },
  '/research': { Page: Research, title: 'Research | Hybotron' }
}

const homeRoute = {
  Page: Home,
  title: 'Hybotron | Protecting Life and the Environment Through Technology'
}

function App() {
  // Normalise trailing slashes so /about/ behaves like /about
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const route = routes[path] ?? homeRoute
  const { Page } = route
  const currentPath = routes[path] ? path : '/'

  useEffect(() => {
    document.title = route.title
  }, [route.title])

  // One canonical tag per page, matching the sitemap URLs (no trailing slash).
  // Any path that falls back to the Home page canonicalises to the homepage.
  useEffect(() => {
    let link = document.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = SITE_URL + currentPath
  }, [currentPath])

  useReveal()

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar currentPath={currentPath} />
      <main id="main">
        <Page />
      </main>
      <Footer />
    </>
  )
}

export default App
