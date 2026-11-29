import { SectionHeading } from "../components/site/Layout";

export default function NotFound() {
  return (
    <section className="section page-section not-found">
      <div className="container">
        <SectionHeading page label="404" title="Page not found.">
          The page may have moved. Find what you need from the directories
          below.
        </SectionHeading>
        <div className="actions">
          <a className="button button-primary" href="/">
            Back to Home
          </a>
          <a className="button button-secondary" href="/products">
            Explore Products
          </a>
        </div>
      </div>
    </section>
  );
}
