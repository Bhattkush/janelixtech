import { useEffect, useRef, useState, type ReactNode } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { contactEmail, siteOrigin } from "../../../../shared/site";
import { products } from "../../../../shared/work";
import { services } from "../../data/services";
import { useTheme } from "../../contexts/ThemeContext";

const navigation = [
  ["Home", "/", "home"],
  ["About", "/about", "about"],
  ["Services", "/services", "services"],
  ["Products", "/products", "products"],
  ["Portfolio", "/portfolio", "portfolio"],
  ["Contact", "/contact", "contact"],
] as const;

export function Brand() {
  return (
    <a href="/" className="brand" aria-label="Janelix Tech home">
      <img src="/brand.svg" width="35" height="35" alt="" />
      <span>
        JANELIX<span> TECH</span>
      </span>
    </a>
  );
}

export function Navbar({ path }: { path: string }) {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function update() {
      setScrolled(window.scrollY > 10);
      if (path !== "/") return;
      const current = [...navigation]
        .reverse()
        .find(
          ([, , section]) =>
            (document.getElementById(section)?.getBoundingClientRect().top ??
              Infinity) <= 160
        );
      setActive(current?.[2] ?? "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header
      className={"site-header" + (scrolled || open ? " header-solid" : "")}
    >
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="container header-inner">
        <Brand />
        <nav
          id="primary-navigation"
          className={open ? "nav-open" : ""}
          aria-label="Primary navigation"
        >
          {navigation.map(([label, route, section]) => (
            <a
              key={route}
              href={path === "/" ? "#" + section : route}
              aria-current={
                path === "/"
                  ? active === section
                    ? "location"
                    : undefined
                  : route !== "/" &&
                      (path === route || path.startsWith(route + "/"))
                    ? "page"
                    : undefined
              }
              onClick={() => {
                if (open && path === "/")
                  document
                    .getElementById(section)
                    ?.focus({ preventScroll: true });
                setOpen(false);
              }}
            >
              {label}
            </a>
          ))}
          <a
            className="button button-primary mobile-cta"
            href={path === "/" ? "#contact" : "/contact"}
            onClick={() => setOpen(false)}
          >
            Get Started
          </a>
        </nav>
        <div className="header-actions">
          <button
            className="icon-button"
            type="button"
            aria-label={
              theme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            onClick={toggleTheme}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            className="button button-primary desktop-cta"
            href={path === "/" ? "#contact" : "/contact"}
          >
            Get Started
          </a>
          <button
            ref={toggle}
            type="button"
            className="icon-button menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>Building intelligent digital products for tomorrow.</p>
          <p>Product development and custom software from India.</p>
        </div>
        <div>
          <h2>Company</h2>
          {navigation.map(([label, route]) => (
            <a key={route} href={route}>
              {label}
            </a>
          ))}
        </div>
        <div>
          <h2>Solutions</h2>
          {[0, 1, 2, 3, 4].map(index => (
            <a
              key={services[index].slug}
              href={"/services#" + services[index].slug}
            >
              {services[index].title}
            </a>
          ))}
        </div>
        <div>
          <h2>Products</h2>
          <a href="/products">Product directory</a>
          {products.map(product => (
            <a key={product.slug} href={"/products/" + product.slug}>
              {product.title}
            </a>
          ))}
        </div>
        <div>
          <h2>Contact</h2>
          <a href={"mailto:" + contactEmail}>{contactEmail}</a>
          <a href={siteOrigin}>Company website</a>
          <a href="https://wa.me/916352999143">WhatsApp</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Janelix Tech. All rights reserved.</span>
        <div>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}

export function SectionHeading({
  label,
  title,
  children,
  page = false,
}: {
  label?: string;
  title: string;
  children?: ReactNode;
  page?: boolean;
}) {
  const Heading = page ? "h1" : "h2";
  return (
    <div className="section-heading">
      {label && <p className="eyebrow">{label}</p>}
      <Heading>{title}</Heading>
      {children && <p className="section-description">{children}</p>}
    </div>
  );
}
