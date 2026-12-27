import { contactEmail } from "../../../shared/site";
import { SectionHeading } from "../components/site/Layout";

export type LegalMode = "privacy" | "terms" | "security";

const meta: Record<
  LegalMode,
  { title: string; label: string; updated: string; toc: [string, string][] }
> = {
  privacy: {
    label: "Janelix Tech · Legal",
    title: "Privacy Policy",
    updated: "December 2026",
    toc: [
      ["collection", "1. Information We Collect"],
      ["usage", "2. How We Use Information"],
      ["security", "3. Data Security & Retention"],
      ["sharing", "4. Third-Party Processors"],
      ["rights", "5. Your Privacy Rights"],
      ["contact", "6. Contact & DPO"],
    ],
  },
  terms: {
    label: "Janelix Tech · Legal",
    title: "Terms & Conditions",
    updated: "December 2026",
    toc: [
      ["acceptance", "1. Acceptance of Terms"],
      ["ip", "2. Intellectual Property"],
      ["engagements", "3. Client Engagements & SLAs"],
      ["acceptable-use", "4. Acceptable Use"],
      ["liability", "5. Limitation of Liability"],
      ["governing-law", "6. Governing Law & Contact"],
    ],
  },
  security: {
    label: "Janelix Tech · Trust Center",
    title: "Security & Compliance",
    updated: "December 2026",
    toc: [
      ["encryption", "1. Encryption & Data Protection"],
      ["access", "2. Access Control & Zero-Trust"],
      ["sdlc", "3. Secure Software Development"],
      ["compliance", "4. Privacy & Regulatory Readiness"],
      ["disclosure", "5. Incident Response & Disclosure"],
    ],
  },
};

export function Legal({ mode = "privacy" }: { mode?: LegalMode }) {
  const info = meta[mode];

  return (
    <article className="section page-section">
      <div className="container legal">
        <SectionHeading page label={info.label} title={info.title} />

        <div className="legal-meta" data-reveal="">
          <span>
            <strong>Last Updated:</strong> {info.updated}
          </span>
          <span>
            <strong>Entity:</strong> Janelix Tech
          </span>
          <span>
            <strong>Contact:</strong>{" "}
            <a href={"mailto:" + contactEmail}>{contactEmail}</a>
          </span>
        </div>

        <nav className="legal-toc" aria-label="Document sections" data-reveal="">
          <p className="legal-toc-title">On this page</p>
          <ul>
            {info.toc.map(([id, label]) => (
              <li key={id}>
                <a href={"#" + id}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {mode === "privacy" && (
          <>
            <section id="collection" className="legal-section">
              <h2>1. Information We Collect</h2>
              <p>
                We collect only the information necessary to communicate with
                you and evaluate or deliver software engineering services:
              </p>
              <ul>
                <li>
                  <strong>Inquiry Details:</strong> Name, business email
                  address, optional company name, requested service, estimated
                  budget, and project description submitted through our contact
                  form.
                </li>
                <li>
                  <strong>Technical &amp; Abuse-Prevention Metadata:</strong>{" "}
                  Temporary request headers and rate-limiting identifiers used
                  solely to protect our inquiry endpoint from spam and
                  automated abuse.
                </li>
              </ul>
            </section>

            <section id="usage" className="legal-section">
              <h2>2. How We Use Information</h2>
              <p>
                Your information is used strictly to respond to your inquiry,
                prepare project proposals, and coordinate technical
                consultations. We do not sell, rent, or trade personal data to
                third parties for marketing purposes.
              </p>
            </section>

            <section id="security" className="legal-section">
              <h2>3. Data Security &amp; Retention</h2>
              <p>
                All communications with our website are encrypted in transit
                using TLS 1.3. Inquiry records are retained only for as long as
                needed to fulfill your request or maintain active business
                correspondence, after which they are securely deleted.
              </p>
            </section>

            <section id="sharing" className="legal-section">
              <h2>4. Third-Party Processors</h2>
              <p>
                Contact form submissions are routed through our configured
                transactional email provider. External links to Janelix
                products or third-party platforms are governed by their
                respective privacy policies.
              </p>
            </section>

            <section id="rights" className="legal-section">
              <h2>5. Your Privacy Rights</h2>
              <p>
                Depending on your jurisdiction (including GDPR and India&apos;s
                Digital Personal Data Protection Act), you have the right to
                request access, correction, or deletion of your personal
                information.
              </p>
            </section>

            <section id="contact" className="legal-section">
              <h2>6. Contact &amp; Data Protection</h2>
              <p>
                To exercise your privacy rights or ask questions about how we
                handle data, email us at{" "}
                <a href={"mailto:" + contactEmail}>{contactEmail}</a>.
              </p>
            </section>
          </>
        )}

        {mode === "terms" && (
          <>
            <section id="acceptance" className="legal-section">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing or using the Janelix Tech website, you agree to
                comply with these Terms &amp; Conditions. Hosted SaaS products
                and custom client engagements are additionally governed by
                their respective Master Services Agreements (MSA) or product
                terms.
              </p>
            </section>

            <section id="ip" className="legal-section">
              <h2>2. Intellectual Property</h2>
              <p>
                All trademarks, brand assets, copy, UI designs, and original
                software showcased on this website remain the intellectual
                property of Janelix Tech or their respective owners.
              </p>
            </section>

            <section id="engagements" className="legal-section">
              <h2>3. Client Engagements &amp; SLAs</h2>
              <p>
                Project previews and case studies illustrate past capabilities.
                Submitting an inquiry initiates a technical consultation;
                deliverables, timelines, pricing, and support SLAs are binding
                only when executed in a written statement of work.
              </p>
            </section>

            <section id="acceptable-use" className="legal-section">
              <h2>4. Acceptable Use</h2>
              <p>
                You agree not to attempt unauthorized access, automated
                scraping, denial-of-service attacks, or abuse of our inquiry
                endpoints or hosted infrastructure.
              </p>
            </section>

            <section id="liability" className="legal-section">
              <h2>5. Limitation of Liability</h2>
              <p>
                This website is provided on an &ldquo;as is&rdquo; basis.
                Janelix Tech is not liable for indirect or consequential damages
                arising from website availability or third-party links.
              </p>
            </section>

            <section id="governing-law" className="legal-section">
              <h2>6. Governing Law &amp; Contact</h2>
              <p>
                These terms are governed by applicable laws in India. Questions
                regarding these terms may be directed to{" "}
                <a href={"mailto:" + contactEmail}>{contactEmail}</a>.
              </p>
            </section>
          </>
        )}

        {mode === "security" && (
          <>
            <section id="encryption" className="legal-section">
              <h2>1. Encryption &amp; Data Protection</h2>
              <p>
                We enforce TLS 1.3 across all web and API endpoints to protect
                data in transit. Sensitive credentials, tokens, and stored
                records are encrypted at rest using AES-256.
              </p>
            </section>

            <section id="access" className="legal-section">
              <h2>2. Access Control &amp; Zero-Trust</h2>
              <p>
                Production environments follow least-privilege principles with
                role-based access control (RBAC), scoped API keys, and
                strict separation between development, staging, and production
                data.
              </p>
            </section>

            <section id="sdlc" className="legal-section">
              <h2>3. Secure Software Development</h2>
              <ul>
                <li>
                  Strict TypeScript compilation, schema validation (Zod), and
                  peer-reviewed pull requests.
                </li>
                <li>
                  Protection against OWASP Top 10 risks including injection,
                  XSS, CSRF, and broken access control.
                </li>
                <li>
                  Rate-limiting and input sanitization on all public-facing API
                  endpoints.
                </li>
              </ul>
            </section>

            <section id="compliance" className="legal-section">
              <h2>4. Privacy &amp; Regulatory Readiness</h2>
              <p>
                Our architectures are designed to support GDPR and India&apos;s
                DPDP Act requirements, emphasizing data minimization, audit
                logging, and clear data retention boundaries.
              </p>
            </section>

            <section id="disclosure" className="legal-section">
              <h2>5. Incident Response &amp; Responsible Disclosure</h2>
              <p>
                If you discover a potential security vulnerability in any
                Janelix Tech property, please report it responsibly to{" "}
                <a href={"mailto:" + contactEmail}>{contactEmail}</a>. We
                investigate all reports promptly.
              </p>
            </section>
          </>
        )}
      </div>
    </article>
  );
}
