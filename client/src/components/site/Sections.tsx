import {
  AppWindow,
  Blocks,
  BrainCircuit,
  Cloud,
  CodeXml,
  Compass,
  GitBranch,
  Layers3,
  LifeBuoy,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TestTubes,
  Waypoints,
} from "lucide-react";
import { services } from "../../data/services";
import { SectionHeading } from "./Layout";
import { HeroVisual } from "./Visuals";

export function Hero() {
  return (
    <section id="home" className="hero" tabIndex={-1}>
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="kicker-dot" /> Software · AI · SaaS
          </p>
          <h1>
            <span>Building Intelligent</span>{" "}
            <span className="hero-accent">Digital Products</span>{" "}
            <span>for Tomorrow.</span>
          </h1>
          <p className="hero-description">
            We transform ideas into powerful software products, intelligent
            applications, and scalable digital solutions that help businesses
            grow.
          </p>
          <div className="actions">
            <a className="button button-primary" href="#products">
              Explore Our Products
            </a>
            <a className="button button-secondary" href="#contact">
              Start a Project
            </a>
          </div>
        </div>
        <HeroVisual />
      </div>
      <div className="hero-strip">
        <div className="container strip-content">
          <span>
            <BrainCircuit /> Applied AI
          </span>
          <span>
            <Blocks /> SaaS Products
          </span>
          <span>
            <Smartphone /> Web &amp; Mobile
          </span>
          <span>
            <Cloud /> Cloud Engineering
          </span>
        </div>
      </div>
    </section>
  );
}

export function About({ page = false }: { page?: boolean }) {
  return (
    <section
      className={"section about" + (page ? " page-section" : "")}
      id="about"
      tabIndex={-1}
    >
      <div className="container">
        <div className="about-top" data-reveal>
          <SectionHeading
            label="About Janelix Tech"
            title="Technology That Turns Ideas Into Reality."
            page={page}
          />
          <div className="about-copy">
            <p>
              Janelix Tech is a software company building products that solve
              practical problems. We develop scalable digital platforms and help
              businesses modernize the way they work through better software.
            </p>
            <p>
              Our goal is to make useful technology accessible to businesses in
              India and internationally. We explore emerging technology, test it
              against real needs, and build with quality and long-term
              maintenance in mind.
            </p>
          </div>
        </div>
        <div className="division-grid" data-reveal>
          <article>
            <div className="division-icon">
              <Layers3 />
            </div>
            <h3>Janelix Products</h3>
            <p>
              We build our product practice around SaaS, AI applications,
              productivity and industry-specific software.
            </p>
            <a className="text-link" href="/products">
              Explore our products
            </a>
          </article>
          <article>
            <div className="division-icon blue-icon">
              <CodeXml />
            </div>
            <h3>Janelix Solutions</h3>
            <p>
              We design and engineer custom web, mobile, AI and cloud solutions
              around the needs of your business.
            </p>
            <a className="text-link" href="/services">
              Explore our services
            </a>
          </article>
        </div>
        <div className="about-philosophy" data-reveal>
          <h2>Build for the people who use it.</h2>
          <p>
            We begin with a real problem, validate the workflow with the people
            closest to it, and build a foundation that can evolve after launch.
          </p>
          <ol className="mini-process">
            <li>Understand the problem</li>
            <li>Test the approach</li>
            <li>Build and improve</li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Services({ page = false }: { page?: boolean }) {
  return (
    <section
      className={"section services" + (page ? " page-section" : "")}
      id="services"
      tabIndex={-1}
    >
      <div className="container">
        <SectionHeading
          label="Janelix Solutions"
          title="Technology Solutions Built Around Your Business."
          page={page}
        >
          Design and engineering for every stage, from a first release to an
          established system ready to grow.
        </SectionHeading>
        <div className="services-grid">
          {services.map(
            ({ slug, icon: Icon, title, description, capabilities }) => (
              <article
                key={slug}
                id={page ? slug : undefined}
                className="service-card"
                data-reveal
              >
                <div className="division-icon">
                  <Icon aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="tags">
                  {capabilities.map(capability => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
                <a
                  className="text-link"
                  href={page ? "/contact" : "/services#" + slug}
                >
                  {page ? "Discuss this service" : "Learn More"}
                  <span className="sr-only"> about {title}</span>
                </a>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}

const differentiators = [
  [
    Blocks,
    "Modern Technology Stack",
    "We select frameworks and platforms around your requirements and the team that will maintain them.",
  ],
  [
    Layers3,
    "Scalable Architecture",
    "We design systems with room for more users, features and integrations as requirements grow.",
  ],
  [
    Target,
    "Business-Focused Development",
    "We connect technical decisions to the workflows and outcomes that matter to your organization.",
  ],
  [
    ShieldCheck,
    "Secure Engineering",
    "We account for access controls, data handling and security testing throughout development.",
  ],
  [
    LifeBuoy,
    "Reliable Technical Support",
    "We plan handover, maintenance and post-launch support with you.",
  ],
  [
    Sparkles,
    "Innovation-Driven Approach",
    "We test emerging tools against practical use cases before recommending them.",
  ],
] as const;

export function WhyChooseUs() {
  return (
    <section className="section why">
      <div className="container why-layout">
        <SectionHeading
          label="The Janelix approach"
          title="Why Businesses Choose Janelix Tech."
        />
        <div className="why-grid">
          {differentiators.map(([Icon, title, description]) => (
            <article key={title} data-reveal>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const process = [
  [
    Compass,
    "Discover",
    "Understand your requirements and business objectives.",
  ],
  [
    Waypoints,
    "Plan",
    "Define the architecture, scope and development roadmap.",
  ],
  [
    AppWindow,
    "Design",
    "Create accessible, user-friendly interfaces and experiences.",
  ],
  [
    CodeXml,
    "Develop",
    "Build scalable frontend, backend and mobile applications.",
  ],
  [
    TestTubes,
    "Test",
    "Check functionality, compatibility, performance and security.",
  ],
  [
    Rocket,
    "Launch",
    "Deploy the solution and provide ongoing technical support.",
  ],
] as const;

export function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <SectionHeading
          label="Development process"
          title="From First Idea to Successful Launch."
        />
        <ol className="timeline">
          {process.map(([Icon, title, description], index) => (
            <li key={title} data-reveal>
              <span className="step-icon">
                <Icon aria-hidden="true" />
              </span>
              <small>0{index + 1}</small>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const tools = [
  [AppWindow, "Frontend", ["React", "TypeScript", "HTML", "CSS"]],
  [Smartphone, "Mobile & cross-platform", ["Mobile web", "Responsive UI"]],
  [CodeXml, "Backend", ["Python", "Node.js", "Express", "REST APIs"]],
  [
    BrainCircuit,
    "AI & Machine Learning",
    ["Python", "OpenCV", "Retrieval-augmented generation"],
  ],
  [Cloud, "Cloud & Tools", ["Vercel", "Vite"]],
  [GitBranch, "Engineering workflow", ["Git", "Design systems"]],
] as const;

export function TechStack() {
  return (
    <section className="section technologies" id="expertise">
      <div className="container">
        <SectionHeading
          label="Technology ecosystem"
          title="Powered by Modern Technologies."
        >
          The tools behind the work, from application interfaces to computer
          vision and deployment.
        </SectionHeading>
        <div className="tech-grid">
          {tools.map(([Icon, label, list]) => (
            <article key={label} data-reveal>
              <Icon aria-hidden="true" />
              <h3>{label}</h3>
              <ul className="tags">
                {list.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
