import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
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
      return <Legal privacy />;
    case "/terms":
      return <Legal privacy={false} />;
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

export default function App({ path }: { path: string }) {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("reveal-in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <ThemeProvider defaultTheme="dark" switchable>
      <Navbar path={path} />
      <main id="main" tabIndex={-1}>
        <Route path={path} />
      </main>
      <Footer />
      <Analytics />
    </ThemeProvider>
  );
}
