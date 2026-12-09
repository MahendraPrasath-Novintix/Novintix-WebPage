"use client";

import { useState } from "react";

const SERVICES = [
  "Product Engineering & Discovery",
  "Supply Chain",
  "Manufacturing",
  "Quality & Regulatory Compliance",
  "Clinical Affairs",
  "Digital Solutions",
  "Something else",
];

export const CONTACT_EMAIL = "connect@novintix.com";

/**
 * Static form: this site has no server, so "Send Message" opens the visitor's email app with the
 * details filled in, addressed to the NovintiX inbox.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const subject = `Website enquiry: ${get("service")}`;
    const lines = [`Name: ${get("first")} ${get("last")}`, `Email: ${get("email")}`];
    if (get("company")) lines.push(`Company: ${get("company")}`);
    if (get("phone")) lines.push(`Phone: ${get("phone")}`);
    lines.push(`Area: ${get("service")}`, "", get("message"));
    const body = lines.join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="ct-form" onSubmit={onSubmit}>
      <h2>Send Us a Message</h2>
      <p className="ct-sub">Fill out the form below and we&rsquo;ll get back to you shortly.</p>
      <hr />

      <div className="ct-row">
        <label>
          <span>First Name <b>*</b></span>
          <input name="first" required placeholder="John" autoComplete="given-name" />
        </label>
        <label>
          <span>Last Name <b>*</b></span>
          <input name="last" required placeholder="Smith" autoComplete="family-name" />
        </label>
      </div>
      <label>
        <span>Email Address <b>*</b></span>
        <input name="email" type="email" required placeholder="john@company.com" autoComplete="email" />
      </label>
      <div className="ct-row">
        <label>
          <span>Company</span>
          <input name="company" placeholder="Your company name" autoComplete="organization" />
        </label>
        <label>
          <span>Phone Number</span>
          <input name="phone" type="tel" placeholder="+1 (555) 000-0000" autoComplete="tel" />
        </label>
      </div>
      <label>
        <span>What can we help with? <b>*</b></span>
        <select name="service" required defaultValue="">
          <option value="" disabled>Select a service area</option>
          {SERVICES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Message <b>*</b></span>
        <textarea name="message" required rows={5} placeholder="Tell us about your project or inquiry..." />
      </label>

      <p className="ct-legal">
        By submitting this form, you agree to be contacted about your enquiry.
      </p>
      <button type="submit" className="ct-submit">Send Message</button>
      {sent && (
        <p role="status" className="ct-sent">
          Your email app should have opened with your message. If it didn&rsquo;t, write to {CONTACT_EMAIL}.
        </p>
      )}
    </form>
  );
}
