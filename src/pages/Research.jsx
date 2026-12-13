import "./Research.css";
import StepGrid from "../components/StepGrid";
import TechnologyCard from "../components/TechnologyCard";

import researchHero from "../assets/optimized/research.webp";

const explorationCards = [
  {
    number: "01",
    title: "Artificial Intelligence",
    description:
      "Exploring intelligent systems, machine learning, computer vision, edge AI and AI-assisted decision making.",
    tags: [
      "Computer Vision",
      "Machine Learning",
      "Edge AI",
      "Generative AI",
      "Intelligent Systems",
    ],
  },
  {
    number: "02",
    title: "Assistive Technology",
    description:
      "Exploring AI-based technologies that can improve accessibility, awareness and independence.",
    tags: [
      "Object Recognition",
      "Vision Based Understanding",
      "Voice Interaction",
      "Navigation Assistance",
      "Accessibility",
    ],
  },
  {
    number: "03",
    title: "IoT & Connected Systems",
    description:
      "Exploring connected devices, sensors, real-time monitoring and intelligent physical systems.",
    tags: [
      "Sensors",
      "Device Communication",
      "Edge Computing",
      "Real-Time Monitoring",
      "Automation",
    ],
  },
  {
    number: "04",
    title: "Smart Agriculture",
    description:
      "Exploring technology-driven approaches for agricultural monitoring and automation.",
    tags: [
      "Agricultural Monitoring",
      "Environmental Data",
      "IoT Sensors",
      "Smart Farming",
    ],
  },
  {
    number: "05",
    title: "New Frameworks & Technologies",
    description:
      "Exploring new software frameworks, development approaches, system architectures and emerging technologies.",
    tags: [
      "Frameworks",
      "Algorithms",
      "Architecture",
      "Automation",
      "Emerging Tech",
    ],
  },
  {
    number: "06",
    title: "Scientific Applied Research",
    description:
      "Exploring scientific concepts and investigating how they can be transformed into practical technological solutions.",
    tags: [
      "Scientific Concepts",
      "Experiments",
      "Applied Research",
      "Technology Transfer",
      "Innovation",
    ],
  },
];

const researchProjects = [
  {
    domain: "AI / VISION",
    title: "AI Smart Vision",
    description:
      "AI, Computer Vision, Edge Processing, and Voice Interaction for real-time assistance.",
  },
  {
    domain: "DATA / ACCOUNT MANAGEMENT",
    title: "Moi Account Management System",
    description:
      "Search, high-integrity data management, resilient system architecture, and secure web API.",
  },
  {
    domain: "MOBILE / UTILITY",
    title: "Milk Manager",
    description:
      "Low-cognitive mobile UX, offline-first data management, and modular application architecture.",
  },
  {
    domain: "REAL-TIME TELEMETRY",
    title: "BusV8",
    description:
      "Location systems, mobile computing, vector maps, and real-time stream synchronization for transit.",
  },
];

const lifeDomains = [
  {
    number: "01",
    title: "PEOPLE",
    description:
      "Human-centric independence, assistive visual perception systems, accessibility software, and physical safety.",
    points: ["Assistive Technology", "Accessibility Tools", "Personal Safety"],
  },
  {
    number: "02",
    title: "LIVING BEINGS",
    description:
      "Non-invasive bio-oriented systems, monitoring and intelligent technologies focused on living beings.",
    points: ["Continuous Monitoring", "Future Protection", "Intelligent Systems"],
  },
  {
    number: "03",
    title: "ENVIRONMENT",
    description:
      "Precise environmental mapping, low-power agricultural systems, resource conservation, and soil diagnostics.",
    points: [
      "Environmental Monitoring",
      "Smart Agriculture",
      "Sustainable Tech",
    ],
  },
  {
    number: "04",
    title: "TECHNOLOGY",
    description:
      "The computational substrate for AI, distributed mesh networking, deterministic algorithms, and robotics.",
    points: ["Applied Edge AI", "Physical IoT", "Intelligent Automation"],
  },
];

const principles = [
  {
    number: "01",
    title: "PURPOSEFUL",
    text: "Research should address meaningful problems. We avoid purely speculative solutions with no grounding in reality.",
  },
  {
    number: "02",
    title: "EXPERIMENTAL",
    text: "Ideas should be tested through practical experimentation. Working evidence can guide prototypes over speculation.",
  },
  {
    number: "03",
    title: "SCIENTIFIC",
    text: "Technology decisions should be guided by evidence, testing and analysis. Zero tolerance for unverified assumptions.",
  },
  {
    number: "04",
    title: "OPEN TO LEARNING",
    text: "Every experiment provides new knowledge. Negative test results are critical data points for continuous iteration.",
  },
  {
    number: "05",
    title: "RESPONSIBLE",
    text: "Technology should be developed with people, living beings and the environment in mind. Safety and ethics are architectural.",
  },
];

const researchFlow = [
  {
    number: "01",
    title: "QUESTION",
    description: "Formulate the core inquiry based on practical human or environmental necessity.",
  },
  {
    number: "02",
    title: "UNDERSTAND",
    description: "Analyze underlying problems, physics, algorithms and boundaries.",
  },
  {
    number: "03",
    title: "EXPLORE",
    description: "Survey competing technologies, frameworks, research and paradigms.",
  },
  {
    number: "04",
    title: "EXPERIMENT",
    description: "Synthesize code, devices, edge inference and lightweight prototypes.",
  },
  {
    number: "05",
    title: "BUILD",
    description: "Engineer end-to-end integrated applications and hardware.",
  },
  {
    number: "06",
    title: "EVALUATE",
    description: "Rigorously stress-test in controlled physical and real-world conditions.",
  },
  {
    number: "07",
    title: "IMPROVE",
    description: "Iterate relentlessly on algorithms, efficiency, reliability and safety.",
  },
];

function Research() {
  return (
    <div className="res-page">
      {/* ================= HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div data-reveal>
            <span className="eyebrow">Research</span>
            <h1>
              Exploring What Technology Can{" "}
              <span className="text-accent">Become.</span>
            </h1>

            <p className="page-hero-lead">
              Hybotron explores new technologies, algorithms, frameworks and
              scientific ideas to develop practical solutions for people,
              living beings and the environment.
            </p>

            <blockquote className="res-hero-quote">
              “Research begins with a question. Engineering turns discoveries
              into useful technology.”
            </blockquote>

            <div className="btn-row">
              <a href="/products" className="btn btn-dark">
                View Projects <span className="btn-arrow">→</span>
              </a>
            </div>
          </div>

          <div className="media res-hero-media" data-reveal style={{ "--reveal-delay": "120ms" }}>
            <img
              src={researchHero}
              alt="Hybotron Research"
              width="1199"
              height="685"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* ================= RESEARCH PURPOSE ================= */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Purpose</span>
            <h2>Research With a Purpose.</h2>
            <p>
              At Hybotron, research is focused on understanding problems,
              exploring possible solutions and transforming useful ideas into
              practical technologies.
            </p>
            <p>
              We experiment with emerging technologies, investigate new
              approaches and continuously learn from development and real-world
              challenges.
            </p>
          </div>

          <div className="res-flow">
            <div className="res-flow-header">
              <span>RESEARCH FLOW ARCHITECTURE // SEQUENTIAL TRANSLATION</span>
              <span>PHASE 01 → 07</span>
            </div>

            <StepGrid steps={researchFlow} highlight="07" columns={7} dark />
          </div>
        </div>
      </section>

      {/* ================= WHAT WE EXPLORE ================= */}
      <section className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Focus Areas</span>
            <h2>What We Explore</h2>
            <p>
              Our research interests span software, intelligent systems,
              connected devices and technologies designed to solve real-world
              problems.
            </p>
          </div>

          <div className="grid grid-3">
            {explorationCards.map((card, index) => (
              <TechnologyCard
                key={card.number}
                number={card.number}
                title={card.title}
                description={card.description}
                delay={(index % 3) * 80}
              >
                <ul className="chips res-tags">
                  {card.tags.map((tag) => (
                    <li className="chip" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </TechnologyCard>
            ))}
          </div>
        </div>
      </section>

      {/* ================= RESEARCH PROJECTS ================= */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Applied Work</span>
            <h2>Research That Becomes Technology</h2>
            <p>
              Hybotron applies research and engineering concepts to practical
              projects.
            </p>
          </div>

          <div className="grid grid-2">
            {researchProjects.map((project, index) => (
              <article
                className="res-project"
                key={project.title}
                data-reveal
                style={{ "--reveal-delay": `${(index % 2) * 90}ms` }}
              >
                <div className="res-project-top">
                  <span>RESEARCH DOMAIN // {project.domain}</span>
                  <strong className="res-status">COMPLETED</strong>
                </div>

                <h3>{project.title}</h3>

                <div className="res-project-concepts">
                  <small>UNDERLYING RESEARCH CONCEPTS</small>
                  <p>{project.description}</p>
                </div>

                <div className="res-project-bottom">
                  <span>VERIFYING DEPLOYMENT</span>
                  <a href="/products">
                    View Project <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LIFE & ENVIRONMENT ================= */}
      <section className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Impact</span>
            <h2>Technology for Life and the Environment.</h2>
            <p>
              Hybotron explores technologies that can contribute to protecting
              people, living beings and the environment.
            </p>
          </div>

          <div className="grid grid-4">
            {lifeDomains.map((domain, index) => (
              <article
                className="res-life-card"
                key={domain.number}
                data-reveal
                style={{ "--reveal-delay": `${index * 80}ms` }}
              >
                <span className="res-life-number">DOMAIN // {domain.number}</span>
                <h3>{domain.title}</h3>
                <p>{domain.description}</p>

                <ul>
                  {domain.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <blockquote className="res-statement" data-reveal>
            “These represent Hybotron's foundational research purpose and
            direction. All developments prioritize non-harm and resource
            stewardship.”
          </blockquote>
        </div>
      </section>

      {/* ================= PRINCIPLES ================= */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Principles</span>
            <h2>Our Research Principles</h2>
            <p>
              Five non-negotiable guidelines governing every exploration, test
              bench, and engineering cycle.
            </p>
          </div>

          <div className="res-principles">
            {principles.map((principle, index) => (
              <TechnologyCard
                key={principle.number}
                number={principle.number}
                title={principle.title}
                description={principle.text}
                delay={index * 70}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="section">
        <div className="container">
          <div className="cta-panel" data-reveal>
            <h2>Have a Problem Worth Researching?</h2>

            <p>
              Technology begins with a question. If you have a challenging
              problem, research idea or technology concept, let's explore it.
            </p>

            <div className="btn-row">
              <a href="#contact" className="btn btn-primary">
                Start a Conversation <span className="btn-arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Research;
