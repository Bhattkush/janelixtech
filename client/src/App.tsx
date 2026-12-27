import { useEffect, useState } from "react";
import { Footer, Navbar } from "./components/site/Layout";
import { Catalog, WorkDetail } from "./components/site/Catalog";
import { Contact } from "./components/site/Contact";
import { About, Services } from "./components/site/Sections";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import { Legal } from "./pages/Legal";
import NotFound from "./pages/NotFound";
import { products, projects } from "../../shared/work";

function Route({ path }: { path: string }) {
  switch (path) {
    case "/":
      return <Home />;
    case "/about":
      return <About page />;
    case "/services":
      return <Services page />;
    case "/products":
      return <Catalog kind="products" page />;
    case "/portfolio":
      return <Catalog kind="portfolio" page />;
    case "/contact":
      return <Contact page />;
    case "/privacy":
      return <Legal mode="privacy" />;
    case "/terms":
      return <Legal mode="terms" />;
    case "/security":
      return <Legal mode="security" />;
  }
  const match = /^\/(products|portfolio)\/([^/]+)$/.exec(path);
  if (match) {
    const kind = match[1] === "products" ? "products" : "portfolio";
    const work = (kind === "products" ? products : projects).find(
      item => item.slug === match[2]
    );
    if (work) return <WorkDetail kind={kind} work={work} />;
  }
  return <NotFound />;
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div
        className="scroll-progress-fill"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

export default function App({ path }: { path: string }) {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      document
        .querySelectorAll("[data-reveal]")
        .forEach(element => element.classList.add("reveal-in"));
      return;
    }
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("reveal-in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [path]);

  return (
    <ThemeProvider defaultTheme="dark" switchable>
      <ScrollProgress />
      <Navbar path={path} />
      <main id="main" tabIndex={-1}>
        <Route path={path} />
      </main>
      <Footer />
    </ThemeProvider>
  );
}
