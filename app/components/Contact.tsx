"use client";

import { FormEvent, useState } from "react";

const email = "ranamdmasud3811@gmail.com";
const whatsappUrl =
  "https://wa.me/601172350102?text=Hi%20MASUM%2C%20I%27d%20like%20to%20talk%20about%20a%20project.";

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const senderEmail = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`
    );

    setSent(true);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="contact section-shell" id="contact">
      <div className="contact-heading">
        <p className="section-kicker">Available for projects</p>
        <h2>Let&apos;s create something <em>great.</em></h2>
      </div>

      <div className="contact-grid">
        <div className="contact-options" aria-label="Message options">
          <a className="contact-option" href={`mailto:${email}`}>
            <span className="contact-option-icon" aria-hidden="true">✉</span>
            <span>
              <small>Email me</small>
              <strong>{email}</strong>
            </span>
            <b aria-hidden="true">↗</b>
          </a>
          <a
            className="contact-option"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-option-icon whatsapp-icon" aria-hidden="true">W</span>
            <span>
              <small>Chat on WhatsApp</small>
              <strong>+60 11-7235 0102</strong>
            </span>
            <b aria-hidden="true">↗</b>
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              <span>Name</span>
              <input name="name" type="text" placeholder="Your name" required />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
          </div>
          <label>
            <span>Message</span>
            <textarea
              name="message"
              placeholder="Tell me about your project..."
              rows={4}
              required
            />
          </label>
          <button type="submit">
            Send message <span aria-hidden="true">→</span>
          </button>
          {sent && (
            <p className="form-status" role="status">
              Opening your email app to send the message.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
