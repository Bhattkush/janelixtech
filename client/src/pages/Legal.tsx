import { contactEmail } from "../../../shared/site";
import { SectionHeading } from "../components/site/Layout";

export function Legal({ privacy }: { privacy: boolean }) {
  return (
    <article className="section page-section">
      <div className="container legal">
        <SectionHeading
          page
          label="Janelix Tech"
          title={privacy ? "Privacy Policy" : "Terms & Conditions"}
        />
        {privacy ? (
          <>
            <h2>Information we receive</h2>
            <p>
              When you contact us, we receive the name, email address, optional
              company, service, budget and project description you share. Our
              inquiry endpoint also uses temporary request information to limit
              abuse.
            </p>
            <h2>How we use it</h2>
            <p>
              We use inquiry details to respond to you and discuss your project.
              The form sends these details through our email provider. If you
              follow links to other apps or services, those services handle
              information under their own policies.
            </p>
            <h2>Your questions and requests</h2>
            <p>
              Contact us about your information or to request a correction or
              deletion at <a href={"mailto:" + contactEmail}>{contactEmail}</a>.
            </p>
          </>
        ) : (
          <>
            <h2>Using this website</h2>
            <p>
              This website describes Janelix Tech products, services and
              selected work. Individual project engagements and hosted products
              may have separate agreements or terms.
            </p>
            <h2>Project previews and inquiries</h2>
            <p>
              Illustrative previews describe design and functionality. A project
              inquiry starts a conversation. Scope, cost, deliverables and
              support are agreed separately in writing.
            </p>
            <h2>Third-party links</h2>
            <p>
              External apps and services are subject to their own terms.
              Questions about these website terms can be sent to{" "}
              <a href={"mailto:" + contactEmail}>{contactEmail}</a>.
            </p>
          </>
        )}
      </div>
    </article>
  );
}
