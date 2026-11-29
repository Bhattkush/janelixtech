import { useState } from "react";
import { Check } from "lucide-react";
import { products, projects, type Work } from "../../../../shared/work";
import { WorkIcon, WorkPreview } from "./Visuals";
import { SectionHeading } from "./Layout";

const kinds = {
  products: {
    label: "Janelix Products",
    all: "All Products",
    title: "Products Designed to Make Business Better.",
    description:
      "We create technology products that simplify workflows, solve business challenges, and empower organizations to work smarter.",
    items: products,
  },
  portfolio: {
    label: "Selected work",
    all: "All Projects",
    title: "Turning Complex Ideas Into Working Products.",
    description:
      "Explore our software work across retail printing, education, healthcare and computer vision.",
    items: projects,
  },
};

export type CatalogKind = keyof typeof kinds;

function WorkCard({ work, kind }: { work: Work; kind: CatalogKind }) {
  const product = kind === "products";
  const tags = product ? work.features : work.stack;
  return (
    <article className="work-card">
      <a
        className="preview-link"
        href={"/" + kind + "/" + work.slug}
        aria-label={"Explore " + work.title}
      >
        <WorkPreview kind={work.kind} title={work.title} />
      </a>
      <div className="work-copy">
        <div className="work-meta">
          <span>{work.category}</span>
          <span className="status">{work.status}</span>
        </div>
        <div className="work-title">
          {product && (
            <div className="mini-icon">
              <WorkIcon kind={work.kind} />
            </div>
          )}
          <h3>{work.title}</h3>
        </div>
        <p>{work.summary}</p>
        {tags.length > 0 && (
          <ul
            className="tags"
            aria-label={product ? "Key features" : "Technologies"}
          >
            {tags.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {!product && (
          <p className="project-features">{work.features.join(" · ")}</p>
        )}
        <div className="actions">
          <a className="text-link" href={"/" + kind + "/" + work.slug}>
            {product ? "Explore Product" : "View Details"}
            <span className="sr-only"> for {work.title}</span>
          </a>
          {work.website && (
            <a className="text-link muted-link" href={work.website}>
              Visit app<span className="sr-only"> for {work.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Catalog({
  kind,
  page = false,
}: {
  kind: CatalogKind;
  page?: boolean;
}) {
  const catalog = kinds[kind];
  const [filter, setFilter] = useState(catalog.all);
  const categories = [...new Set(catalog.items.map(item => item.category))];
  const filtered =
    filter === catalog.all
      ? catalog.items
      : catalog.items.filter(item => item.category === filter);
  const featured = !page && kind === "portfolio" && filter === catalog.all;
  const visible = featured ? filtered.slice(0, 4) : filtered;
  return (
    <section
      className={"section catalog " + kind + (page ? " page-section" : "")}
      id={kind}
      tabIndex={-1}
    >
      {kind === "products" && <span id="our-apps" className="legacy-anchor" />}
      {kind === "portfolio" && <span id="projects" className="legacy-anchor" />}
      <div className="container">
        <SectionHeading label={catalog.label} title={catalog.title} page={page}>
          {catalog.description}
        </SectionHeading>
        <div className="filter-row" role="group" aria-label={"Filter " + kind}>
          {[catalog.all, ...categories].map(category => (
            <button
              type="button"
              key={category}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          {visible.length} {kind === "products" ? "products" : "projects"} shown
        </p>
        <div className={featured ? "work-grid featured-work" : "work-grid"}>
          {visible.map(work => (
            <WorkCard work={work} kind={kind} key={work.slug} />
          ))}
        </div>
        {!page && (
          <a
            className="button button-secondary directory-link"
            href={"/" + kind}
          >
            {kind === "products" ? "Product Directory" : "All Case Studies"}
          </a>
        )}
      </div>
    </section>
  );
}

export function WorkDetail({ work, kind }: { work: Work; kind: CatalogKind }) {
  const relatedWork =
    kind === "portfolio"
      ? projects
          .filter(
            project =>
              project.slug !== work.slug && project.category === work.category
          )
          .slice(0, 3)
      : [];
  return (
    <article className="section page-section">
      <div className="container">
        <a className="text-link breadcrumb" href={"/" + kind}>
          {kind === "products" ? "Product directory" : "Portfolio"}
        </a>
        <SectionHeading page label={work.category} title={work.title}>
          {work.summary}
        </SectionHeading>
        <p className="detail-meta">
          <span className="status">{work.status}</span> {work.attribution}
        </p>
        {work.website && (
          <a className="button button-primary" href={work.website}>
            Visit app
          </a>
        )}
        <figure className="detail-preview">
          <WorkPreview kind={work.kind} title={work.title} />
          <figcaption>Illustrative interface for {work.title}.</figcaption>
        </figure>
        <div className="detail-grid">
          <section>
            <h2>Problem</h2>
            <p>{work.problem}</p>
          </section>
          <section>
            <h2>Solution</h2>
            <p>{work.solution}</p>
          </section>
          <section>
            <h2>Key features</h2>
            <ul className="check-list">
              {work.features.map(feature => (
                <li key={feature}>
                  <Check size={17} />
                  {feature}
                </li>
              ))}
            </ul>
          </section>
          {work.stack.length > 0 && (
            <section>
              <h2>Technology stack</h2>
              <ul className="tags">
                {work.stack.map(technology => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </section>
          )}
          <section className="implementation">
            <h2>Implementation and challenges</h2>
            <p>{work.implementation}</p>
          </section>
        </div>
        {relatedWork.length > 0 && (
          <section className="related-work">
            <h2>Related work</h2>
            <ul className="actions">
              {relatedWork.map(project => (
                <li key={project.slug}>
                  <a className="text-link" href={"/portfolio/" + project.slug}>
                    {project.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}
