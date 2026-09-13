/* Signal Noir: global shell with an editorial nav rail, precise systems language, and calm interactions — now with scroll-driven motion. */
import { useMemo, useState } from "react";
import { Link } from "wouter";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Circle,
  Code2,
  Cpu,
  Globe2,
  Layers3,
  Menu,
  MessageCircle,
  MoveRight,
  Network,
  Phone,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useReveal } from "./hooks/useReveal";
import { useActiveSection } from "./hooks/useActiveSection";
import { useScrollProgress } from "./hooks/useScrollProgress";
import { useTilt } from "./hooks/useTilt";
import { CountUp } from "./components/CountUp";

const projects = [
  {
    name: "Eye Cancer Detection",
    category: "AI / ML",
    label: "AI / COMPUTER VISION",
    text: "A research-led computer vision project for analyzing eye-related images and surfacing potential abnormalities for expert review.",
    tech: ["Python", "Deep Learning", "OpenCV"],
    accent: "mint",
  },
  {
    name: "E-Learning Platform",
    category: "Education",
    label: "WEB / EDUCATION",
    text: "An interactive learning environment for courses, resources, progress tracking, and student workflows.",
    tech: ["React", "Auth", "Dashboard"],
    accent: "blue",
  },
  {
    name: "Neacres",
    category: "Mobile",
    label: "MOBILE APPLICATION",
    text: "A friendly healthcare navigation experience that helps people find the right specialist and nearby hospitals with less guesswork.",
    tech: ["Web App", "Health UX", "Location"],
    accent: "orange",
    url: "https://near-cares.vercel.app/",
  },
  {
    name: "Doc Chatbot",
    category: "AI / ML",
    label: "AI / KNOWLEDGE SYSTEMS",
    text: "A document intelligence interface that lets users retrieve relevant information through natural language conversations.",
    tech: ["LLM", "RAG", "Search"],
    accent: "mint",
  },
  {
    name: "QuizCraft AI",
    category: "Education",
    label: "AI / EDUCATION",
    text: "A helpful learning companion that turns a topic into engaging quizzes, question sets, and moments for review.",
    tech: ["AI", "Learning", "Web App"],
    accent: "blue",
    url: "https://quizcraftai.base44.app/",
  },
  {
    name: "NMediaSoft Website",
    category: "Web",
    label: "WEB DEVELOPMENT",
    text: "A professional digital presence built to communicate a technology company’s services with clarity.",
    tech: ["Design", "React", "CMS"],
    accent: "orange",
  },
  {
    name: "Doctor Appointment System",
    category: "Software",
    label: "HEALTHCARE SOFTWARE",
    text: "A scheduling platform for connecting patients, doctors, clinics, and appointment operations.",
    tech: ["Workflows", "Auth", "Payments"],
    accent: "mint",
  },
  {
    name: "CodeMap",
    category: "Education",
    label: "DEVELOPER / EDUCATION",
    text: "A structured digital experience for exploring programming concepts and coding-related resources.",
    tech: ["Learning", "Search", "UX"],
    accent: "blue",
  },
];

const services = [
  {
    icon: Cpu,
    number: "01",
    title: "Artificial Intelligence & Machine Learning",
    text: "Intelligent systems, predictive models, computer vision, and AI-powered applications grounded in real use cases.",
  },
  {
    icon: Globe2,
    number: "02",
    title: "Web Development",
    text: "Modern, scalable, responsive websites and web applications that move from first click to daily workflow.",
  },
  {
    icon: Phone,
    number: "03",
    title: "Mobile App Development",
    text: "User-friendly Android and cross-platform applications with thoughtful mobile backend integration.",
  },
  {
    icon: MessageCircle,
    number: "04",
    title: "AI Chatbots",
    text: "Document, knowledge-base, and customer support assistants that make information easier to reach.",
  },
  {
    icon: Code2,
    number: "05",
    title: "Custom Software Development",
    text: "Business systems, appointment workflows, educational platforms, and custom dashboards built around your requirements.",
  },
  {
    icon: Layers3,
    number: "06",
    title: "UI/UX & Product Design",
    text: "Responsive interfaces, design systems, prototypes, and product experiences people can understand quickly.",
  },
];

const railIds = [
  "expertise",
  "services",
  "projects",
  "about",
  "our-apps",
  "contact",
];
const navIds = ["about", "services", "projects", "our-apps", "contact"];

/** Wraps a card in a pointer-follow tilt + cursor-sheen effect. Forwards any
 * extra DOM props (e.g. `data-reveal`) straight through to the element. */
function TiltCard({
  className = "",
  children,
  style,
  tag: Tag = "article" as const,
  ...rest
}: {
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  tag?: "article" | "div";
  [key: string]: unknown;
}) {
  const { ref, onMouseMove, onMouseLeave } = useTilt<HTMLElement>(5);
  return (
    <Tag
      ref={ref as never}
      className={`tilt ${className}`}
      style={style}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </Tag>
  );
}

/** Slow, seamless horizontal ticker of the studio's focus areas. */
function Marquee() {
  const items = [
    "ARTIFICIAL INTELLIGENCE",
    "MACHINE LEARNING",
    "WEB DEVELOPMENT",
    "MOBILE APPLICATIONS",
    "AI CHATBOTS",
    "CUSTOM SOFTWARE",
    "UI / UX DESIGN",
    "CLOUD & AUTOMATION",
  ];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={i}>
            {item}
            <i></i>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Fixed hairline across the very top of the viewport showing page-scroll progress. */
function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div
      className="scroll-progress"
      style={{ width: `${progress}%` }}
      aria-hidden="true"
    ></div>
  );
}

/** Floating round button that fades in after scrolling, returning the visitor to the top. */
function ScrollToTop() {
  const progress = useScrollProgress();
  const visible = progress > 8;
  return (
    <button
      className={`scroll-top ${visible ? "visible" : ""}`}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <ArrowUp size={17} />
    </button>
  );
}

function BrandMark({ small = false }: { small?: boolean }) {
  return (
    <div
      className={`brand-mark ${small ? "brand-mark-small" : ""}`}
      aria-label="Janelix Tech mark"
    >
      <img src="/manus-storage/janelix-mark_814a9c11.png" alt="" />
      <span>
        JANELIX
        <br />
        <b>TECH</b>
      </span>
    </div>
  );
}

function PersistentRail() {
  const active = useActiveSection(railIds);
  const activeIndex = Math.max(railIds.indexOf(active), 0);
  return (
    <aside className="persistent-rail" aria-hidden="true">
      <div className="rail-mark">
        <span>JX</span>
        <i></i>
      </div>
      <div className="rail-track">
        {railIds.map((id, i) => (
          <span key={id} className={i === activeIndex ? "active" : ""}>
            0{i}
          </span>
        ))}
      </div>
      <div className="rail-caption">
        APPLIED INTELLIGENCE / PRODUCT ENGINEERING
      </div>
    </aside>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navIds);
  const links = ["About", "Services", "Projects", "Our Apps", "Contact"];
  return (
    <header className="site-header">
      <Link href="/" className="brand-link" onClick={() => setOpen(false)}>
        <BrandMark />
      </Link>
      <nav className={open ? "nav-open" : ""}>
        {links.map(link => {
          const id = link.toLowerCase().replaceAll(" ", "-");
          return (
            <a
              key={link}
              href={`#${id}`}
              className={active === id ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          );
        })}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
          Let’s work together <ArrowUpRight size={15} />
        </a>
      </nav>
      <button
        className="menu-button"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: string;
}) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <i></i>
      <strong>{children}</strong>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-art" aria-hidden="true">
        <img src="/manus-storage/janelix-hero-network_a7540b55.png" alt="" />
        <div className="hero-art-overlay"></div>
      </div>
      <div className="hero-content">
        <div className="eyebrow load-in" style={{ "--d": "0ms" } as never}>
          <span className="pulse-dot"></span> SYSTEMS / READY{" "}
          <span className="eyebrow-rule"></span> EST. 2026
        </div>
        <h1 className="load-in" style={{ "--d": "90ms" } as never}>
          Building <em>intelligent</em>
          <br />
          digital solutions
          <br />
          for the future.
        </h1>
        <p className="load-in" style={{ "--d": "180ms" } as never}>
          JANELIX TECH turns complex workflows into dependable products — from
          AI-assisted research tools and document intelligence to the web and
          mobile systems teams rely on every day.
        </p>
        <div
          className="hero-actions load-in"
          style={{ "--d": "260ms" } as never}
        >
          <a className="button button-primary" href="#projects">
            Explore our work <MoveRight size={18} />
          </a>
          <a className="button button-ghost" href="#contact">
            Let’s work together <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="hero-note load-in" style={{ "--d": "340ms" } as never}>
          <span>01</span>
          <span className="note-line"></span>
          <span>AI / SOFTWARE / PRODUCT</span>
        </div>
      </div>
      <div className="hero-side-label">
        JANELIX TECH
        <br />
        <span>BUILDING WHAT’S NEXT</span>
      </div>
    </section>
  );
}

function Stats() {
  const uniqueTech = useMemo(
    () => new Set(projects.flatMap(p => p.tech)).size,
    []
  );
  const items = [
    { to: projects.length, suffix: "+", label: "Projects shipped" },
    { to: services.length, suffix: "", label: "Core disciplines" },
    { to: uniqueTech, suffix: "+", label: "Technologies used" },
    { to: 100, suffix: "%", label: "Ideas taken seriously" },
  ];
  return (
    <section className="stats" data-reveal>
      <div className="stats-grid">
        {items.map((item, i) => (
          <div className="stat" key={item.label} style={{ "--i": i } as never}>
            <strong>
              <CountUp to={item.to} suffix={item.suffix} />
            </strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Expertise() {
  const items = [
    "Artificial Intelligence",
    "Machine Learning",
    "Web Development",
    "Mobile Applications",
    "Cloud Solutions",
    "Automation",
    "Database Solutions",
  ];
  return (
    <section className="expertise" id="expertise">
      <div className="expertise-intro reveal" data-reveal>
        <SectionLabel number="00">OUR CAPABILITY</SectionLabel>
        <p>
          Applied intelligence, shipped with care. We bring product thinking and
          engineering discipline to the systems that move a business forward.
        </p>
      </div>
      <div className="expertise-list">
        {items.map((item, i) => (
          <div
            key={item}
            className="expertise-item reveal"
            data-reveal
            style={{ "--i": i } as never}
          >
            <span>0{i + 1}</span>
            <strong>{item}</strong>
            <ArrowUpRight size={16} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section services" id="services">
      <div className="section-heading reveal" data-reveal>
        <SectionLabel number="01">WHAT WE BUILD</SectionLabel>
        <h2>
          From first
          <br />
          <em>principles</em> to product.
        </h2>
        <p>
          Bring us the challenge, the rough idea, or the workflow that feels
          harder than it should. We’ll help you find a clear way forward.
        </p>
      </div>
      <div className="services-grid">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <TiltCard
              className="service-card reveal"
              style={{ "--i": i } as never}
              key={service.number}
              data-reveal
            >
              <div className="card-top">
                <span>{service.number}</span>
                <Icon size={23} strokeWidth={1.5} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#contact" aria-label={`Discuss ${service.title}`}>
                Discuss this service <ArrowUpRight size={15} />
              </a>
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = useMemo(
    () =>
      filter === "All" ? projects : projects.filter(p => p.category === filter),
    [filter]
  );
  const filters = ["All", "AI / ML", "Web", "Mobile", "Software", "Education"];
  return (
    <section className="section projects" id="projects">
      <div className="section-heading project-heading reveal" data-reveal>
        <SectionLabel number="02">SELECTED WORK</SectionLabel>
        <h2>
          Ideas, made
          <br />
          <em>tangible.</em>
        </h2>
        <p>
          Every project starts with a question worth answering. These are a few
          of the systems we’ve shaped along the way.
        </p>
      </div>
      <div className="filter-row">
        {filters.map(item => (
          <button
            key={item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="projects-grid">
        {visible.map((project, i) => (
          <TiltCard
            className={`project-card accent-${project.accent} reveal`}
            style={{ "--i": i % 4 } as never}
            key={project.name}
            data-reveal
          >
            <div className={`project-visual visual-${i % 4}`}>
              <div className="project-visual-grid"></div>
              <span className="project-index">
                PROJECT / {String(i + 1).padStart(2, "0")}
              </span>
              <div className="project-shape">
                <Network size={42} strokeWidth={1} />
              </div>
              <span className="project-label">{project.label}</span>
            </div>
            <div className="project-copy">
              <div className="project-meta">
                <span>{project.category}</span>
                <Circle size={5} fill="currentColor" />
              </div>
              <h3>{project.name}</h3>
              <p>{project.text}</p>
              <div className="tech-list">
                {project.tech.map(t => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              {project.url ? (
                <a
                  className="project-link"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  View live project <ArrowUpRight size={15} />
                </a>
              ) : (
                <button
                  onClick={() =>
                    toast.info(`${project.name} details are being prepared.`)
                  }
                >
                  View details <ArrowUpRight size={15} />
                </button>
              )}
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}

function About() {
  const steps = ["Understand", "Design", "Build", "Test", "Deploy", "Improve"];
  return (
    <section className="section about" id="about">
      <div className="about-visual reveal" data-reveal>
        <div className="about-orbit orbit-1"></div>
        <div className="about-orbit orbit-2"></div>
        <div className="about-core">
          <Sparkles size={30} />
          <span>JX / 01</span>
        </div>
        <div className="about-caption">
          A practical, curious
          <br />
          approach to technology.
        </div>
      </div>
      <div className="about-copy reveal" data-reveal>
        <SectionLabel number="03">ABOUT THE STUDIO</SectionLabel>
        <h2>
          Good technology
          <br />
          should feel <em>clear.</em>
        </h2>
        <p>
          JANELIX TECH is a technology-focused software company dedicated to
          building innovative digital products using Artificial Intelligence,
          Machine Learning, web development, and mobile application development.
        </p>
        <div className="about-columns">
          <div>
            <h3>Our mission</h3>
            <p>
              To make innovative technology accessible through practical,
              reliable, and intelligent digital solutions.
            </p>
          </div>
          <div>
            <h3>Our vision</h3>
            <p>
              To become a trusted technology partner for teams building the next
              generation of digital products.
            </p>
          </div>
        </div>
        <div className="process">
          <span className="process-title">OUR APPROACH</span>
          <div>
            {steps.map((step, i) => (
              <span key={step} style={{ "--i": i } as never}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                {step}
                {i < steps.length - 1 && <MoveRight size={14} />}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Apps() {
  return (
    <section className="section apps" id="our-apps">
      <div className="app-copy reveal" data-reveal>
        <SectionLabel number="04">OUR APPS</SectionLabel>
        <span className="app-badge">
          <Check size={13} /> PUBLISHED ON GOOGLE PLAY
        </span>
        <h2>
          Meet
          <br />
          <em>Neacres.</em>
        </h2>
        <p>
          A mobile application designed around a simpler, more connected
          everyday experience. Built with care from the first interaction to the
          last.
        </p>
        <a className="button button-primary" href="#contact">
          Talk about an app <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="phone-stage reveal" data-reveal>
        <div className="phone phone-back">
          <div className="phone-screen">
            <span>NEACRES</span>
            <div className="phone-lines"></div>
          </div>
        </div>
        <div className="phone phone-front">
          <div className="phone-notch"></div>
          <div className="phone-screen">
            <span className="phone-greeting">Good morning</span>
            <strong>
              Make room
              <br />
              for what matters.
            </strong>
            <div className="phone-widget">
              <span>Today’s focus</span>
              <b>3 priorities</b>
              <div className="widget-bar">
                <i></i>
              </div>
            </div>
            <div className="phone-row">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
        <div className="app-note">
          APP / 01 <span></span> AVAILABLE ON GOOGLE PLAY
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function submitInquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError("");

    const form = new FormData(event.currentTarget);
    const inquiry = Object.fromEntries(form.entries());

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(
          result?.error || "Unable to send your inquiry right now."
        );
      }

      setSent(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to send your inquiry right now."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="contact-intro reveal" data-reveal>
        <SectionLabel number="05">START A CONVERSATION</SectionLabel>
        <h2>
          Have an idea?
          <br />
          <em>Let’s build it</em>
          <br />
          together.
        </h2>
        <p>
          Have a project idea, a process to simplify, or a question you’re still
          shaping? Start a conversation with JANELIX TECH and we’ll take it from
          there.
        </p>
        <div className="contact-links">
          <a href="tel:6352999143">
            <Phone size={16} /> 6352999143
          </a>
          <a href="tel:9898322706">
            <Phone size={16} /> 9898322706
          </a>
          <a href="mailto:jenelixtech1212@gmail.com">
            <Send size={16} /> jenelixtech112@gmail.com
          </a>
          <a href="https://wa.me/916352999143" target="_blank" rel="noreferrer">
            <MessageCircle size={16} /> WhatsApp us
          </a>
        </div>
      </div>
      <form
        className="contact-form reveal"
        data-reveal
        onSubmit={submitInquiry}
      >
        <div className="form-intro">
          <span>LET’S MAKE SOMETHING USEFUL.</span>
          <span>FIELD / 01</span>
        </div>
        {sent ? (
          <div className="form-success">
            <Check size={34} />
            <h3>Thank you for sending your inquiry.</h3>
            <p>Our team will contact you shortly.</p>
            <button
              type="button"
              className="button button-ghost"
              onClick={() => setSent(false)}
            >
              Send another
            </button>
          </div>
        ) : (
          <>
            <label>
              Full name
              <input required name="name" placeholder="Your name" />
            </label>
            <div className="form-row">
              <label>
                Email address
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                />
              </label>
              <label>
                Phone number
                <input name="phone" placeholder="Optional" />
              </label>
            </div>
            <div className="form-row">
              <label>
                Company <span>(optional)</span>
                <input name="company" placeholder="Company name" />
              </label>
              <label>
                Project type
                <select required name="type" defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>AI / ML</option>
                  <option>Web Development</option>
                  <option>Mobile App</option>
                  <option>Custom Software</option>
                  <option>Chatbot</option>
                  <option>Other</option>
                </select>
              </label>
            </div>
            <label>
              Message
              <textarea
                required
                name="message"
                rows={4}
                placeholder="Tell us what you’re thinking about..."
              ></textarea>
            </label>
            <button
              className="button button-primary"
              type="submit"
              disabled={sending}
            >
              {sending ? (
                "Sending..."
              ) : (
                <>
                  Send message <MoveRight size={18} />
                </>
              )}
            </button>
            {error && <small role="alert">{error}</small>}
            <small>
              We’ll never use your information for anything other than replying
              to your enquiry.
            </small>
          </>
        )}
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <BrandMark small />
        <p>
          Building intelligent digital solutions
          <br />
          for the future.
        </p>
        <a className="back-top" href="#home">
          Back to top <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© 2026 JANELIX TECH. All Rights Reserved.</span>
        <span>AI / SOFTWARE / PRODUCT</span>
        <span>
          INDIA <span className="footer-dot">●</span> AVAILABLE WORLDWIDE
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  return (
    <div className="app">
      <ScrollProgress />
      <PersistentRail />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Expertise />
        <Services />
        <Projects />
        <About />
        <Apps />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
