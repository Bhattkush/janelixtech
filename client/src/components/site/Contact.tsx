import {
  CheckCircle2,
  ChevronDown,
  Globe2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import {
  inquiryBudgets,
  inquiryServices,
} from "../../../../shared/inquiry-options";
import { contactEmail, siteOrigin } from "../../../../shared/site";
import { SectionHeading } from "./Layout";

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: readonly string[];
}) {
  return (
    <label>
      {label}
      <span className="select-wrap">
        <select required name={name} defaultValue="">
          <option value="" disabled>
            Select {label.toLowerCase()}
          </option>
          {options.map(option => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown size={16} aria-hidden="true" />
      </span>
    </label>
  );
}

export function Contact({ page = false }: { page?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setState("sending");
    setError("");
    try {
      const { inquirySchema } = await import("../../../../shared/inquiry");
      const validation = inquirySchema.safeParse(fields);
      if (!validation.success) {
        const field = validation.error.issues[0].path[0];
        setError(
          field === "message"
            ? "Please enter a project description of at least 10 characters."
            : "Please check the form fields and try again."
        );
        if (typeof field === "string")
          form.querySelector<HTMLElement>("[name='" + field + "']")?.focus();
        setState("idle");
        return;
      }
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
        signal: AbortSignal.timeout(25000),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        setError(
          response.status === 429
            ? "Too many attempts. Please wait and try again."
            : "Your inquiry could not be sent. Please try again or email us directly."
        );
        setState("idle");
        return;
      }
      setState("sent");
    } catch {
      setState("idle");
      setError(
        "We couldn’t confirm your inquiry. Please try again or email us directly."
      );
    }
  }

  const channels: Array<{ icon: ReactNode; href: string; text: string }> = [
    { icon: <Mail />, href: "mailto:" + contactEmail, text: contactEmail },
    { icon: <Globe2 />, href: siteOrigin, text: "Company website" },
    {
      icon: <MessageCircle />,
      href: "https://wa.me/916352999143",
      text: "Message us on WhatsApp",
    },
  ];

  return (
    <section
      className={"section contact" + (page ? " page-section" : "")}
      id="contact"
      tabIndex={-1}
    >
      <div className="container contact-grid">
        <div className="contact-info">
          <SectionHeading
            page={page}
            label="Start a conversation"
            title="Have an Idea? Let's Build Something Great."
          >
            Tell us what you’re building and where you need help.
          </SectionHeading>
          <div className="contact-links">
            {channels.map(channel => (
              <a href={channel.href} key={channel.href}>
                <span className="mini-icon">{channel.icon}</span>
                {channel.text}
              </a>
            ))}
          </div>
          <div className="phone-links">
            <a href="tel:+916352999143">+91 63529 99143</a>
            <a href="tel:+919898322706">+91 98983 22706</a>
          </div>
        </div>
        <form
          className="inquiry-form"
          aria-label="Project inquiry"
          aria-busy={state === "sending"}
          onSubmit={submit}
        >
          <div role="status">
            {state === "sent" && (
              <div className="success">
                <CheckCircle2 />
                <h2>Inquiry submitted</h2>
                <p>We’ll use the email address you provided to reply.</p>
                <button
                  className="button button-secondary"
                  type="button"
                  onClick={() => setState("idle")}
                >
                  Send another inquiry
                </button>
              </div>
            )}
          </div>
          {state !== "sent" && (
            <>
              <h2>Project inquiry</h2>
              <div className="inquiry-fields">
                <label>
                  Full Name
                  <input
                    name="name"
                    autoComplete="name"
                    minLength={2}
                    maxLength={100}
                    required
                  />
                </label>
                <label>
                  Email Address
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </label>
                <label>
                  Company Name <small>(optional)</small>
                  <input
                    name="company"
                    autoComplete="organization"
                    maxLength={120}
                  />
                </label>
                <SelectField
                  name="type"
                  label="Service Required"
                  options={inquiryServices}
                />
                <SelectField
                  name="budget"
                  label="Project Budget"
                  options={inquiryBudgets}
                />
                <label className="wide-field">
                  Project Description
                  <textarea
                    name="message"
                    rows={4}
                    minLength={10}
                    maxLength={4000}
                    required
                    placeholder="Goals, requirements, or an ideal timeline"
                  />
                </label>
              </div>
              <div className="honeypot" aria-hidden="true">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <button
                className="button button-primary"
                type="submit"
                disabled={state === "sending"}
              >
                <Send size={17} aria-hidden="true" />
                {state === "sending" ? "Sending inquiry…" : "Send Inquiry"}
              </button>
              <p className="form-note">
                We use these details to respond to your inquiry.{" "}
                <a href="/privacy">Privacy Policy</a>
              </p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
