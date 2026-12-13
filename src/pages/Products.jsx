import "./Products.css";
import StepGrid from "../components/StepGrid";
import TechnologyCard from "../components/TechnologyCard";

import aiSmartVision from "../assets/optimized/ai_smart_vision.webp";
import moiAccount from "../assets/moi_account_management.jpg";
import milkManager from "../assets/optimized/milk_manager.webp";
import busv8 from "../assets/optimized/busv8.webp";
import thick from "../assets/product_think.jpg";

const products = [
  {
    image: moiAccount,
    title: "Moi Account Management System",
    description:
      "Dual-language event accounting console. Integrates Tamil and English phonetics to resolve culturally varied name spellings during traditional gatherings.",
    points: [
      "Fuzzy search using custom Levenshtein weight",
      "Tamil phonetic normalization",
      "Voice-assisted account lookup",
      "Two-factor numeric verification gate",
    ],
    tech: "React • Node.js • Express • MySQL • Fuse.js",
    status: "LIVE VERIFIED PRODUCTION BUILD",
  },
  {
    image: milkManager,
    fit: "contain",
    title: "Milk Manager App",
    description:
      "Hyper-focused household accounting utility designed specifically for daily milk-buying and supply tracking.",
    points: [
      "Replaces error-prone manual calendar matings with zero-latency volume inputs",
      "Payment cycle projections and automatic monthly settlement reconciliation",
      "Flexible rate/price tariff configuration per supplier source",
      "Full offline operation on encrypted relational device storage",
    ],
    tech: "Mobile App • SQLite Storage • Chart Engine",
    status: "STABLE ARCHITECTURE RUNNING LOCAL",
  },
  {
    image: busv8,
    title: "BusV8 Smart Campus Bus Tracker",
    description:
      "Decentralized campus transit locator operating with zero onboard telematics hardware. Leverages passive student device GPS relays to construct real-time fleet positioning metrics with Kalman-filtered interpolation.",
    points: [
      "Battery-efficient low frequency background geolocation beacon",
      "Geospatial 2D sphere indexing with sub-second polygon queries",
      "JWT-authenticated driver & rider roles with route fencing",
    ],
    tech: "React Native • Expo • Node.js • Express.js • MongoDB",
    status: "COMMUNITY VALIDATED REAL-TIME NETWORK",
  },
];

const pillars = [
  {
    number: "01",
    title: "Software Architecture",
    description:
      "Resilient distributed schemas, idempotent REST microservices, low-friction relational data models, and localized zero-fail state management.",
    index: "INDEX: NODE • REST • ACID",
  },
  {
    number: "02",
    title: "Computer Vision & Edge AI",
    description:
      "INT8 quantized neural networks running locally on low-power silicon, tailored for object tagging, spatial triangulation, and acoustic synthesis.",
    index: "INDEX: TENSORRT • YOLO • EDGE/FOOT",
  },
  {
    number: "03",
    title: "Mobile Engineering",
    description:
      "Native cross-platform applications engineered for low-memory footprints, background location beacons, and rock-solid offline synchronization.",
    index: "INDEX: REACT NATIVE • EXPO • SQLITE",
  },
  {
    number: "04",
    title: "System Integration",
    description:
      "Harmonizing diverse sensory feeds, geospatial spatial coordinates, local databases, and dual-language voice interfaces into monolithic units.",
    index: "INDEX: GEOSPATIAL • AUDIO • PIPELINES",
  },
];

const pipeline = [
  {
    number: "01",
    title: "Identify",
    description: "Uncover concrete physical-world friction.",
  },
  {
    number: "02",
    title: "Research",
    description: "Audit existing methods and hardware bounds.",
  },
  {
    number: "03",
    title: "Design",
    description: "Create architectures and offline data schemas.",
  },
  {
    number: "04",
    title: "Develop",
    description: "Code clean systems with strict typing.",
  },
  {
    number: "05",
    title: "Test",
    description: "Simulate network zero and sensor degradation.",
  },
  {
    number: "06",
    title: "Optimize",
    description: "Quantize models and trim runtime memory.",
  },
  {
    number: "07",
    title: "Deliver",
    description: "Deploy production-ready verifiable systems.",
  },
];

const featuredFeatures = [
  {
    title: "Spatial Bounding",
    text: "Real-time stereoscopic distance estimation down to 5cm precision.",
  },
  {
    title: "Currency Classifier",
    text: "Instant recognition for Indian banknotes.",
  },
  {
    title: "Color Calibration",
    text: "High-fidelity surface chromatic extraction.",
  },
  {
    title: "Binaural Haptics",
    text: "Directional acoustic guidance relayed straight to wireless earbud mesh.",
  },
];

const benchmarkColumns = [
  "INITIATIVE",
  "DOMAIN / SCOPE",
  "CORE COMPUTE STACK",
  "DISTINCT ADVANTAGE",
  "DEPLOY STATUS",
];

const benchmarkRows = [
  [
    "AI Smart Vision",
    "Computer Vision & Assistive AI",
    "Jetson, TensorRT, YOLOv8",
    "100% offline edge inference under 45ms latency",
    "COMPLETED",
  ],
  [
    "Moi Account Management",
    "Dual-Language Data Systems",
    "React, Node, Express, MySQL, Fuse",
    "Tamil phonetic fuzzy algorithm & PIN challenge",
    "COMPLETED",
  ],
  [
    "Milk Manager",
    "Mobile Ledger & Accounting",
    "Mobile App, Local Embedded SQLite",
    "Zero dependency local double-entry reconciliation",
    "COMPLETED",
  ],
  [
    "BusV8 Campus Tracker",
    "Real-Time Geospatial Mesh",
    "React Native, Node, Mongo, 2D Sphere",
    "Crowdsourced transit mesh without GPS hardware",
    "COMPLETED",
  ],
];

function Products() {
  const pipelineSteps = pipeline.map((step) => ({
    ...step,
    label: `${step.number} / PIPELINE`,
  }));

  return (
    <div className="prod-page">
      {/* ================= HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div data-reveal>
            <span className="eyebrow">Products</span>
            <h1>
              Turning Ideas Into Real
              <span className="text-accent"> Technology.</span>
            </h1>

            <p className="page-hero-lead">
              An independent engineering laboratory translating rigorous
              algorithmic inquiry into operational edge AI, high-reliability
              mobile utilities, and distributed geospatial networks. Built for
              physical-world friction and real human constraints.
            </p>

            <div className="btn-row">
              <a href="#systems" className="btn btn-primary">
                View Systems <span className="btn-arrow">→</span>
              </a>
            </div>
          </div>

          <div className="media prod-hero-media" data-reveal style={{ "--reveal-delay": "120ms" }}>
            <img
              src={thick}
              alt="Hybotron technology systems"
              width="961"
              height="640"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* ================= SYSTEMS & APPLICATIONS ================= */}
      <section className="section" id="systems">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Portfolio</span>
            <h2>Systems &amp; Applications</h2>
          </div>

          {/* Featured: AI Smart Vision */}
          <article className="prod-featured" data-reveal>
            <div className="prod-featured-content">
              <div className="prod-featured-labels">
                <span className="prod-label prod-label-accent">
                  COMPUTE: NVIDIA JETSON ORIN NANO
                </span>
                <span className="prod-label">OFFLINE PIPELINE</span>
              </div>

              <span className="prod-featured-category">
                ASSISTIVE INTELLIGENCE / SPATIAL PERCEPTION
              </span>

              <h3>AI Smart Vision</h3>

              <p>
                An offline-first wearable spatial perception module engineered
                for visually impaired navigation. Processing 360-degree
                environmental streams locally without cloud telemetry,
                guaranteeing safety latency thresholds under complete network
                deprivation.
              </p>

              <ul className="prod-featured-features">
                {featuredFeatures.map((feature) => (
                  <li key={feature.title}>
                    <strong>{feature.title}</strong>
                    <span>{feature.text}</span>
                  </li>
                ))}
              </ul>

              <div className="prod-featured-next">
                <span>NEXT PHASE FIRMWARE MODULES</span>
                <strong>
                  OCR Text Reading (In Progress) • Facial/Item Tagging (In Progress)
                </strong>
              </div>
            </div>

            <div className="prod-featured-media">
              <img
                src={aiSmartVision}
                alt="AI Smart Vision"
                width="583"
                height="355"
                loading="lazy"
                decoding="async"
              />
            </div>
          </article>

          {/* Product cards */}
          <div className="grid grid-3 prod-cards">
            {products.map((product, index) => (
              <article
                className="prod-card"
                key={product.title}
                data-reveal
                style={{ "--reveal-delay": `${index * 90}ms` }}
              >
                <div className={`prod-card-media ${product.fit === "contain" ? "is-contain" : ""}`}>
                  <img
                    src={product.image}
                    alt={product.title}
                    width="640"
                    height="400"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="prod-card-body">
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>

                  <ul className="prod-card-points">
                    {product.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <div className="prod-card-tech">
                    <strong>Tech Stack</strong>
                    <span>{product.tech}</span>
                  </div>

                  <span className="prod-status">{product.status}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BENCHMARK MATRIX ================= */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Overview</span>
            <h2>Systems Benchmark Matrix</h2>
          </div>

          <div className="prod-matrix" data-reveal>
            <table>
              <thead>
                <tr>
                  {benchmarkColumns.map((column) => (
                    <th scope="col" key={column}>
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {benchmarkRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, index) =>
                      index === 0 ? (
                        <th scope="row" key={cell} data-label={benchmarkColumns[index]}>
                          {cell}
                        </th>
                      ) : (
                        <td key={cell} data-label={benchmarkColumns[index]}>
                          {index === row.length - 1 ? (
                            <span className="prod-status">{cell}</span>
                          ) : (
                            cell
                          )}
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================= CORE TECHNICAL PILLARS ================= */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Expertise</span>
            <h2>Core Technical Pillars</h2>
          </div>

          <div className="grid grid-4">
            {pillars.map((pillar, index) => (
              <TechnologyCard
                key={pillar.number}
                number={pillar.number}
                title={pillar.title}
                description={pillar.description}
                dark
                delay={index * 80}
              >
                <small className="prod-pillar-index">{pillar.index}</small>
              </TechnologyCard>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ENGINEERING PIPELINE ================= */}
      <section className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Method</span>
            <h2>The 7-Step Engineering Pipeline</h2>
            <p>
              Our standardized development rigor applied to every laboratory
              initiative.
            </p>
          </div>

          <StepGrid steps={pipelineSteps} highlight="07" columns={7} />
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="section section-tight">
        <div className="container">
          <div className="cta-panel" data-reveal>
            <h2>Have an Idea Worth Building?</h2>

            <p>
              We partner with enterprise teams, deeptech founders, and academic
              institutions to take tough algorithmic theories and convert them
              into hardened physical systems.
            </p>

            <div className="btn-row">
              <a href="#contact" className="btn btn-primary">
                Contact Hybotron <span className="btn-arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Products;
