import heroBg from '../assets/optimized/herobg.webp'
import ecosystemGraphics from '../assets/Ecosystem_graphics.png'
import moiAccount from '../assets/moi_account_management.jpg'
import busv8 from '../assets/optimized/busv8.webp'
import aiSmartVision from '../assets/optimized/ai_smart_vision.webp'
import tech from '../assets/optimized/tech.webp'
import milkManager from '../assets/optimized/milk_manager.webp'
import TechnologyCard from '../components/TechnologyCard'
import ProjectCard from '../components/ProjectCard'
import './Home.css'

const technologies = [
  {
    code: '01',
    title: 'Software',
    description:
      'Web applications, mobile applications, dashboards, APIs and cloud-based software solutions.'
  },
  {
    code: '02',
    title: 'Artificial Intelligence',
    description:
      'AI-powered systems, intelligent automation, computer vision, machine learning and advanced AI solutions.'
  },
  {
    code: '03',
    title: 'IoT',
    description:
      'Connected devices, sensors, monitoring systems and intelligent IoT solutions for real-world applications.'
  },
  {
    code: '04',
    title: 'Smart Agriculture',
    description:
      'Technology for farm monitoring, environmental sensing and intelligent agricultural systems.'
  },
  {
    code: '05',
    title: 'Robotics & Automation',
    description:
      'Intelligent machines, control systems and automation technologies for practical applications.'
  },
  {
    code: '06',
    title: 'Research & Innovation',
    description:
      'Algorithms, frameworks, prototypes and exploration of emerging technologies for practical use.'
  }
]

const projects = [
  {
    image: moiAccount,
    title: 'Moi Account Management',
    description:
      'A web-based account management and search system designed to quickly find and manage account records. It supports English/Tamil search, fuzzy matching for spelling variations, and displays account details in a simple, mobile-friendly interface.',
    technologies: 'React.js • Node.js • MySQL • Fuse.js'
  },
  {
    image: busv8,
    title: 'BusV8',
    description:
      'The system aims to provide students with a convenient way to identify and track their college bus in real time without requiring a dedicated GPS tracking device on every bus.',
    technologies: 'Google Maps • JavaScript • Node.js • MySQL'
  },
  {
    image: aiSmartVision,
    title: 'AI Smart Vision',
    description:
      'An offline-first AI assistive system designed to help visually impaired users understand and navigate their surroundings. It combines computer vision, voice interaction, navigation and audio guidance.',
    technologies: 'Python • YOLOv8 • OpenCV • PaddleOCR'
  },
  {
    image: milkManager,
    fit: 'contain',
    title: 'Milk Manager',
    description:
      'A mobile application designed for daily milk buyers, especially homemakers. It allows users to record their daily milk quantity, amount, date and time and automatically calculates totals and payments.',
    technologies: 'React Native • Expo • Node.js • Express.js'
  }
]

const missionPoints = [
  { title: 'Biosphere Protection', text: 'Autonomous ecological intelligence' },
  { title: 'Low-Power Edge Telemetry', text: 'Zero-waste environmental sensing' },
  { title: 'Non-Invasive Monitoring', text: 'Human and ecosystem safety' }
]

function Hero() {
  return (
    <section className="home-hero" id="home">
      <img
        className="home-hero-bg"
        src={heroBg}
        alt=""
        aria-hidden="true"
        width="1200"
        height="675"
        fetchPriority="high"
      />
      <div className="home-hero-grid" aria-hidden="true" />

      <div className="container home-hero-inner">
        <p className="home-hero-kicker">TECHNOLOGY • RESEARCH • INNOVATION</p>
        <h1 className="home-hero-title">HYBOTRON</h1>

        <h2 className="home-hero-statement">
          Protecting Life and the Environment{' '}
          <span>Through Technology.</span>
        </h2>

        <p className="home-hero-lead">
          Hybotron researches and develops software, artificial intelligence, IoT,
          intelligent systems and emerging technologies to solve real-world problems.
        </p>

        <div className="btn-row home-hero-actions">
          <a href="/technologies" className="btn btn-primary">
            Explore Technologies <span className="btn-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}

function VisionSection() {
  return (
    <section className="home-vision section-tight">
      <div className="container home-vision-inner" data-reveal>
        <p className="home-vision-support">
          Researching, designing and building intelligent technologies for real-world problems.
        </p>
        <p className="home-vision-green">
          Hybotron develops software, artificial intelligence, IoT, intelligent
          systems and emerging technologies with a focus on practical innovation
          and a better future.
        </p>
      </div>
    </section>
  )
}

function TechnologyBuild() {
  return (
    <section className="section" id="about">
      <div className="container home-build">
        <div className="home-build-content" data-reveal>
          <span className="eyebrow">About Hybotron</span>
          <h2>Technology Build for Real-World Solutions</h2>

          <p>
            Hybotron is a technology and research company exploring software,
            artificial intelligence, IoT, intelligent systems and emerging
            technologies to create practical solutions for real-world challenges.
          </p>

          <p>
            We believe that early-stage scientific rigor, paired with ethical
            engineering and human-centered design, creates technologies capable
            of defending delicate ecosystems, securing sustainable resources,
            and enhancing human capabilities without destabilizing biological harmony.
          </p>

          <a href="/about" className="btn btn-dark">
            About Hybotron <span className="btn-arrow">→</span>
          </a>
        </div>

        <div className="home-build-media media" data-reveal style={{ '--reveal-delay': '120ms' }}>
          <img src={tech} alt="Hybotron technology" width="900" height="810" loading="lazy" decoding="async" />
        </div>
      </div>
    </section>
  )
}

function WhatWeDo() {
  return (
    <section className="section section-dark home-what" id="technologies">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Capabilities</span>
          <h2>What We Do</h2>
          <p>
            From software systems to intelligent hardware, we explore technologies
            that can create meaningful impact.
          </p>
        </div>

        <div className="grid grid-3">
          {technologies.map((technology, index) => (
            <TechnologyCard
              key={technology.code}
              number={technology.code}
              title={technology.title}
              description={technology.description}
              dark
              delay={(index % 3) * 80}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function Ecosystem() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head center" data-reveal>
          <span className="eyebrow">Integrated Approach</span>
          <h2>One Technology Ecosystem</h2>
        </div>

        <div className="home-ecosystem" data-reveal>
          <img
            src={ecosystemGraphics}
            alt="Hybotron technology ecosystem: AI, Software, IoT, Robotics, Cloud, Embedded, Agriculture and Research connected to the Hybotron core"
            width="736"
            height="535"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section section-alt" id="products">
      <div className="container">
        <div className="home-projects-head" data-reveal>
          <div className="section-head">
            <span className="eyebrow">Projects</span>
            <h2>Solutions for the Real World</h2>
            <p>Hybotron builds Real-World solutions in efficient ways.</p>
          </div>
          <a href="/products" className="btn btn-outline">
            View All Products <span className="btn-arrow">→</span>
          </a>
        </div>

        <div className="grid grid-2">
          {projects.map((project, index) => (
            <ProjectCard project={project} key={project.title} delay={(index % 2) * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Mission() {
  return (
    <section className="section section-dark home-mission" id="research">
      <div className="container home-mission-inner">
        <span className="eyebrow" data-reveal>Our Vision</span>
        <blockquote data-reveal>
          “To protect all living beings and the environment through science and technology.”
        </blockquote>

        <p data-reveal>
          Technology should not only advance what we can build.
          It should also help us protect life, resources and the environment.
        </p>

        <ul className="home-mission-points">
          {missionPoints.map((point, index) => (
            <li key={point.title} data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}>
              <strong>{point.title}</strong>
              <span>{point.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function CallToAction() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-panel" data-reveal>
          <h2>Have a Problem Worth Solving?</h2>

          <p>
            Let's explore how software, AI, IoT and emerging technologies can
            help turn an idea or challenge into a practical solution.
          </p>

          <div className="btn-row">
            <a href="#contact" className="btn btn-primary">
              Contact Hybotron <span className="btn-arrow">→</span>
            </a>
            <a href="/products" className="btn btn-ghost-light">
              Explore Solutions
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <VisionSection />
      <TechnologyBuild />
      <WhatWeDo />
      <Ecosystem />
      <Projects />
      <Mission />
      <CallToAction />
    </>
  )
}
