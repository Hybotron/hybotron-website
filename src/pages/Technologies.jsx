import heroImage from '../assets/optimized/technologies_hero_image.webp'
import techStackBackground from '../assets/optimized/tech_stack_bg.webp'

import python from '../assets/tech_stack_logos/python.png'
import javascript from '../assets/tech_stack_logos/javascript.png'
import html from '../assets/tech_stack_logos/html.png'
import css from '../assets/tech_stack_logos/css.png'
import react from '../assets/tech_stack_logos/react.png'
import reactNative from '../assets/tech_stack_logos/react_native.png'
import node from '../assets/tech_stack_logos/node.png'
import express from '../assets/tech_stack_logos/express.png'
import mongodb from '../assets/tech_stack_logos/mongodb.png'
import mysql from '../assets/tech_stack_logos/mysql.png'
import psql from '../assets/tech_stack_logos/psql.png'
import api from '../assets/tech_stack_logos/api.png'
import androidStudio from '../assets/tech_stack_logos/android_studio.png'
import postman from '../assets/tech_stack_logos/postman.png'
import github from '../assets/tech_stack_logos/github.png'
import ubuntu from '../assets/tech_stack_logos/ubuntu.png'
import blender from '../assets/tech_stack_logos/blender.png'
import figma from '../assets/tech_stack_logos/figma.png'

import antigravity from '../assets/ai_dev_tools_logos/antigravity.png'
import chatgpt from '../assets/ai_dev_tools_logos/chatgpt.png'
import claude from '../assets/ai_dev_tools_logos/claude.png'
import gemini from '../assets/ai_dev_tools_logos/gemini.png'
import githubCopilot from '../assets/ai_dev_tools_logos/github_copilot.png'

import StepGrid from '../components/StepGrid'
import './Technologies.css'

const techStack = [
  {
    name: 'Python',
    image: python,
    description:
      'Python is a powerful backend programming language. It is widely used for software development, AI and machine learning.'
  },
  {
    name: 'JavaScript',
    image: javascript,
    description:
      'A high-level programming language used for creating interactive web applications.'
  },
  {
    name: 'HTML',
    image: html,
    description:
      'HTML is the standard markup language used to structure web pages and applications.'
  },
  {
    name: 'CSS',
    image: css,
    description:
      'A fundamental stylesheet language used to describe presentation and visual design.'
  },
  {
    name: 'React',
    image: react,
    description:
      'Open-source front-end JavaScript library for building dynamic and reusable user interfaces.'
  },
  {
    name: 'React Native',
    image: reactNative,
    description:
      'Open-source framework used to build native mobile applications using React.'
  },
  {
    name: 'Node.js',
    image: node,
    description:
      'A JavaScript runtime environment used to build scalable and efficient server-side applications.'
  },
  {
    name: 'Express.js',
    image: express,
    description:
      'A lightweight Node.js framework for building APIs and web applications.'
  },
  {
    name: 'MongoDB',
    image: mongodb,
    description:
      'A popular document-oriented NoSQL database designed for flexible and scalable applications.'
  },
  {
    name: 'MySQL',
    image: mysql,
    description:
      'A popular open-source relational database used for storing and managing structured data.'
  },
  {
    name: 'PostgreSQL',
    image: psql,
    description:
      'A powerful open-source object-relational database system designed for complex applications.'
  },
  {
    name: 'API',
    image: api,
    description:
      'A set of standardized rules and protocols that allow different software applications to communicate.'
  },
  {
    name: 'Android Studio',
    image: androidStudio,
    description:
      'Integrated development environment used for Android application development.'
  },
  {
    name: 'Postman',
    image: postman,
    description:
      'An API development and testing platform used to build, test and document APIs.'
  },
  {
    name: 'GitHub',
    image: github,
    description:
      'A web-based platform for version control, collaboration and software development.'
  },
  {
    name: 'Ubuntu',
    image: ubuntu,
    description:
      'Open-source operating system widely used for development, servers and IoT environments.'
  },
  {
    name: 'Blender',
    image: blender,
    description:
      'A free and open-source 3D creation suite for modeling, animation and visual effects.'
  },
  {
    name: 'Figma',
    image: figma,
    description:
      'A collaborative web-based interface design and prototyping tool.'
  }
]

const aiTools = [
  {
    name: 'Antigravity',
    image: antigravity
  },
  {
    name: 'ChatGPT',
    image: chatgpt
  },
  {
    name: 'Claude',
    image: claude
  },
  {
    name: 'Gemini',
    image: gemini
  },
  {
    name: 'GitHub Copilot',
    image: githubCopilot
  }
]

const ecosystem = [
  {
    number: '01',
    title: 'SOFTWARE',
    subtitle: 'Web & Software UI'
  },
  {
    number: '02',
    title: 'EDGE AI',
    subtitle: 'Low-latency models'
  },
  {
    number: '03',
    title: 'IOT SENSORS',
    subtitle: 'Field systems'
  },
  {
    number: '04',
    title: 'AUTOMATIONS',
    subtitle: 'Motor automation'
  },
  {
    number: '05',
    title: 'CLOUD MESH',
    subtitle: 'Infrastructure'
  },
  {
    number: '06',
    title: 'RESEARCH',
    subtitle: 'Scientific inquiry'
  }
]

const deploymentSteps = [
  {
    number: '01',
    title: 'TECHNOLOGY',
    heading: 'Building Block',
    description:
      'Algorithms, microcontrollers, and neural models selected.'
  },
  {
    number: '02',
    title: 'INTERFACE',
    heading: 'Hardware/Code',
    description:
      'Bridging software outputs to firmware and cloud telemetry.'
  },
  {
    number: '03',
    title: 'SYSTEM',
    heading: 'Unified Prototype',
    description:
      'End-to-end operational system functioning autonomously.'
  },
  {
    number: '04',
    title: 'TESTING',
    heading: 'Stress Testing',
    description:
      'Validating under thermal, electrical, and network variance.'
  },
  {
    number: '05',
    title: 'DEPLOYMENT',
    heading: 'Real-World Action',
    description:
      'Active monitoring, continuous feedback, and reliable runtime.'
  }
]

function TechnologyHero() {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div data-reveal>
          <span className="eyebrow">Technologies</span>
          <h1>
            Technology That Connects <span className="text-accent">Ideas</span> to Reality.
          </h1>

          <p className="page-hero-lead">
            Exploring, engineering, and integrating technologies to build
            intelligent systems for real-world problems. Hybotron works across
            software, artificial intelligence, IoT, embedded systems, intelligent
            hardware, and emerging bio-digital technologies.
          </p>

          <div className="btn-row">
            <a href="#tech-stack" className="btn btn-primary">
              Our Tech Stack <span className="btn-arrow">→</span>
            </a>
          </div>
        </div>

        <div className="media tech-hero-media" data-reveal style={{ '--reveal-delay': '120ms' }}>
          <img
            src={heroImage}
            alt="Hybotron technology and innovation"
            width="518"
            height="345"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  )
}

function TechStack() {
  return (
    <section
      className="section section-dark tech-stack"
      id="tech-stack"
      style={{ '--tech-stack-bg': `url(${techStackBackground})` }}
    >
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Tools & Platforms</span>
          <h2>Our Tech Stack</h2>
        </div>

        <ul className="tech-stack-grid">
          {techStack.map((tech, index) => (
            <li
              className="tech-stack-card"
              key={tech.name}
              data-reveal
              style={{ '--reveal-delay': `${(index % 6) * 50}ms` }}
            >
              <div className="tech-stack-logo">
                <img src={tech.image} alt="" width="199" height="132" loading="lazy" decoding="async" />
              </div>
              <h3>{tech.name}</h3>
              <p>{tech.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function AiDevelopmentTools() {
  return (
    <section className="section">
      <div className="container tech-ai">
        <div className="section-head" data-reveal>
          <span className="eyebrow">AI-Assisted Development</span>
          <h2>AI Development Tools</h2>
          <p>
            Hybotron uses AI-assisted development tools to accelerate software
            development, explore ideas, analyze problems, generate and improve
            code, create documentation, and support research and experimentation.
          </p>
        </div>

        <ul className="tech-ai-grid">
          {aiTools.map((tool, index) => (
            <li
              className="tech-ai-tool"
              key={tool.name}
              data-reveal
              style={{ '--reveal-delay': `${index * 60}ms` }}
            >
              <img src={tool.image} alt="" width="184" height="133" loading="lazy" decoding="async" />
              <span>{tool.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function InterconnectedSection() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-head center" data-reveal>
          <span className="eyebrow">Integration</span>
          <h2>Interconnected, Not Isolated.</h2>
          <p>
            Real breakthroughs occur where disciplines intersect. Hybotron combines
            software engineering, embedded firmware, neural AI, and physical
            hardware into coherent systems.
          </p>
        </div>

        <ul className="tech-eco-grid">
          {ecosystem.map((item, index) => (
            <li
              className="tech-eco-card"
              key={item.number}
              data-reveal
              style={{ '--reveal-delay': `${index * 60}ms` }}
            >
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function DeploymentSection() {
  const steps = deploymentSteps.map((step) => ({
    number: step.number,
    label: `${step.number}. ${step.title}`,
    title: step.heading,
    description: step.description
  }))

  return (
    <section className="section">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Delivery</span>
          <h2>From Technology to Deployed Solution</h2>
          <p>
            How raw computational building blocks and micro-circuits evolve into
            robust real-world installations.
          </p>
        </div>

        <StepGrid steps={steps} highlight="05" columns={5} />
      </div>
    </section>
  )
}

function TechnologyChallenge() {
  return (
    <section className="section section-tight">
      <div className="container">
        <div className="cta-panel" data-reveal>
          <h2>Have a Complex Technology Challenge?</h2>

          <p>
            Let's explore how software engineering, artificial intelligence, IoT
            sensing, and edge hardware can be combined to build a concrete,
            reliable solution.
          </p>

          <div className="btn-row">
            <a href="#contact" className="btn btn-primary">
              Contact Hybotron <span className="btn-arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Technologies() {
  return (
    <div className="tech-page">
      <TechnologyHero />
      <TechStack />
      <AiDevelopmentTools />
      <InterconnectedSection />
      <DeploymentSection />
      <TechnologyChallenge />
    </div>
  )
}
