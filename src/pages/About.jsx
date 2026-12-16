import hybotronLogo from '../assets/optimized/hybotron_logo.webp'
import StepGrid from '../components/StepGrid'
import TechnologyCard from '../components/TechnologyCard'
import './About.css'

const whoWeAreCards = [
  {
    text: 'Hybotron is a technology and research company focused on exploring how science, engineering and technology can be transformed into practical solutions.'
  },
  {
    text: 'We work across software, artificial intelligence, IoT, smart agriculture, robotics and intelligent systems while continuously exploring new algorithms, frameworks and emerging technologies.'
  },
  {
    text: 'Starting as a focused independent initiative, Hybotron is being built with a long-term vision of creating through research, product development, collaboration and real-world applications.'
  }
]

const whyHybotron = [
  {
    number: '01',
    title: 'Challenge',
    description: 'Real-world ecological and computational problems.'
  },
  {
    number: '02',
    title: 'Research',
    description: 'Scientific inquiry, exploratory algorithmic research.'
  },
  {
    number: '03',
    title: 'Engineering',
    description: 'Transform research into usable hardware and software.'
  },
  {
    number: '04',
    title: 'Technology',
    description: 'Intelligent systems and practical applications.'
  },
  {
    number: '05',
    title: 'Practical Solution',
    description: 'Meaningful environmental and real-world impact.'
  }
]

const missionPoints = [
  {
    number: '01',
    title: 'Research',
    description: 'Explore knowledge and possibilities.'
  },
  {
    number: '02',
    title: 'Design',
    description: 'Engineer architectures and concepts.'
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Build software, hardware and intelligent systems.'
  },
  {
    number: '04',
    title: 'Impact',
    description: 'Apply technology to meaningful real-world problems.'
  }
]

const technologyCycle = [
  {
    number: '01',
    title: 'Identify',
    description: 'Understand the problem.'
  },
  {
    number: '02',
    title: 'Research',
    description: 'Study existing knowledge and approaches.'
  },
  {
    number: '03',
    title: 'Design',
    description: 'Create architectures and concepts.'
  },
  {
    number: '04',
    title: 'Build',
    description: 'Develop working prototypes.'
  },
  {
    number: '05',
    title: 'Test',
    description: 'Experiment and validate solutions.'
  },
  {
    number: '06',
    title: 'Improve',
    description: 'Iterate and refine performance.'
  },
  {
    number: '07',
    title: 'Apply',
    description: 'Move toward practical applications.'
  }
]

const beliefs = [
  {
    number: '01',
    title: 'Scientific Thinking',
    description: 'Use research, experimentation and evidence to guide development.'
  },
  {
    number: '02',
    title: 'Innovation',
    description: 'Explore new approaches and challenge existing assumptions.'
  },
  {
    number: '03',
    title: 'Responsibility',
    description: 'Consider the impact of technology on people, living beings and the environment.'
  },
  {
    number: '04',
    title: 'Engineering',
    description: 'Turn ideas into reliable and useful systems.'
  },
  {
    number: '05',
    title: 'Continuous Learning',
    description: 'Keep learning as technology and knowledge evolve.'
  },
  {
    number: '06',
    title: 'Collaboration',
    description: 'Work with people and organizations to solve complex problems.'
  }
]

function AboutHero() {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div className="about-hero-content" data-reveal>
          <span className="eyebrow">About Hybotron</span>
          <h1>
            Building Technology
            <span className="about-hero-sub">
              With <strong>Purpose.</strong>
            </span>
          </h1>

          <p className="page-hero-lead">
            Hybotron is an emerging technology and research company exploring
            software, artificial intelligence, IoT, intelligent systems and
            emerging technologies to solve real-world problems.
          </p>

          <div className="btn-row">
            <a href="/technologies" className="btn btn-primary">
              Explore Our Technologies <span className="btn-arrow">→</span>
            </a>
          </div>

          <p className="about-hero-tags">
            Focus • Research • Technology • Real-World Impact
          </p>
        </div>

        <div className="about-hero-logo" data-reveal style={{ '--reveal-delay': '120ms' }}>
          <div className="about-hero-orbit" aria-hidden="true" />
          <img src={hybotronLogo} alt="Hybotron logo" width="320" height="320" />
        </div>
      </div>
    </section>
  )
}

function FoundedBar() {
  return (
    <section className="about-founded-wrap">
      <div className="container">
        <div className="about-founded" data-reveal>
          <div className="about-founded-year">2026</div>

          <div className="about-founded-content">
            <h2>Hybotron Founded</h2>
            <p>
              Hybotron began as an independent technology initiative focused on
              software development, research, experimentation and emerging technologies.
            </p>
          </div>

          <span className="about-founded-label">
            SCIENCE • ENGINEERING • INNOVATION
          </span>
        </div>
      </div>
    </section>
  )
}

function WhoWeAre() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Company</span>
          <h2>Who We Are</h2>
        </div>

        <div className="about-who-grid">
          <div className="about-who-highlight" data-reveal>
            <img
              className="about-who-highlight-logo"
              src={hybotronLogo}
              alt=""
              width="136"
              height="136"
              loading="lazy"
            />
            <p>
              Transforming scientific inquiry and deep engineering into reliable,
              real-world tools that safeguard our shared future.
            </p>
          </div>

          <div className="about-who-cards">
            {whoWeAreCards.map((item, index) => (
              <div
                className="about-who-card"
                key={item.text}
                data-reveal
                style={{ '--reveal-delay': `${index * 80}ms` }}
              >
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-who-brand" aria-hidden="true">HYBOTRON</div>
      </div>
    </section>
  )
}

function WhyHybotron() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Our Reason</span>
          <h2>Why Hybotron?</h2>
          <p>
            Technology is rapidly changing how we interact with the world.
            At the same time, living beings and the environment face increasingly
            complex challenges.
          </p>
          <p>
            Hybotron exists to explore how science, engineering and technology
            can be used responsibly to understand these challenges and develop
            practical solutions.
          </p>
        </div>

        <StepGrid steps={whyHybotron} highlight="05" columns={5} />
      </div>
    </section>
  )
}

function VisionMission() {
  return (
    <section className="section section-dark about-vm">
      <div className="container about-vm-grid">
        <article className="about-vm-block" data-reveal>
          <span className="eyebrow">Our Vision</span>

          <blockquote>
            “To protect all living beings and the environment through science
            and technology.”
          </blockquote>

          <p>
            We envision a future where technological progress contributes not only
            to human advancement, but also to the protection of life and the environment.
          </p>

          <div className="about-vision-symbol" aria-label="Science, Life, Systems">
            <span>SCIENCE</span>
            <b>LIFE</b>
            <span>SYSTEMS</span>
          </div>
        </article>

        <article className="about-vm-block" data-reveal style={{ '--reveal-delay': '120ms' }}>
          <span className="eyebrow">Our Mission</span>

          <blockquote>
            “To research, design, and develop innovative software, AI, IoT,
            hardware, and intelligent systems that solve real-world problems and
            contribute to the protection of life and the environment.”
          </blockquote>

          <ol className="about-mission-grid">
            {missionPoints.map((item) => (
              <li className="about-mission-item" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  )
}

function TechnologyCycle() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Process</span>
          <h2>From Ideas to Technology</h2>
          <p>
            A disciplined scientific cycle transforming raw inquiry into durable
            deployments.
          </p>
        </div>

        <StepGrid steps={technologyCycle} highlight="07" columns={7} />
      </div>
    </section>
  )
}

function WhatWeBelieve() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Values</span>
          <h2>What We Believe</h2>
        </div>

        <div className="grid grid-3">
          {beliefs.map((item, index) => (
            <TechnologyCard
              key={item.number}
              number={item.number}
              title={item.title}
              description={item.description}
              delay={(index % 3) * 80}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutQuote() {
  return (
    <section className="section about-quote">
      <div className="container" data-reveal>
        <h2>
          “Technology should create progress without losing sight{' '}
          <span>of what we are protecting.”</span>
        </h2>

        <p>
          Hybotron is building toward that idea through research, engineering
          and continuous innovation.
        </p>
      </div>
    </section>
  )
}

function Founder() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Leadership</span>
          <h2>Founder</h2>
        </div>

        <article className="about-founder" data-reveal>
          <div className="about-founder-body">
            <h3>Tamilselvan</h3>
            <span className="about-founder-role">Founder • Hybotron</span>

            <p>
              I founded Hybotron in 2026 with an interest in building practical
              technologies through software development, artificial intelligence,
              IoT and research. My focus is on exploring new technologies,
              developing useful systems, and turning ideas into real-world solutions.
            </p>

            <ul className="chips">
              <li className="chip">Systems</li>
              <li className="chip">Research</li>
              <li className="chip">AI</li>
              <li className="chip">Engineering</li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  )
}

function BuildMeaningful() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-panel" data-reveal>
          <h2>Let’s Build Something Meaningful.</h2>

          <p>
            Have an idea, problem, research opportunity or technology project?
            Let’s explore what can be built.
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

export default function About() {
  return (
    <div className="about-page">
      <AboutHero />
      <FoundedBar />
      <WhoWeAre />
      <WhyHybotron />
      <VisionMission />
      <TechnologyCycle />
      <WhatWeBelieve />
      <AboutQuote />
      <Founder />
      <BuildMeaningful />
    </div>
  )
}
