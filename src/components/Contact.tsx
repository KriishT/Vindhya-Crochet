"use client";

import { useState, FormEvent } from "react";

type FormState = { name: string; email: string; message: string };
const empty: FormState = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<FormState>(empty);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    /* Wire up to your email service here (e.g. Resend, Formspree, EmailJS). */
    setSubmitted(true);
  }

  return (
    <section className="section" id="contact" aria-label="Contact Vindhya">
      <div className="container">
        <div className="section-eyebrow">
          <div className="divider-row" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#F4A7B5">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
            </svg>
            <span className="section-tag">Say hello</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#F4A7B5">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
            </svg>
          </div>
        </div>

        <h2 className="section-title">Let&rsquo;s talk crochet</h2>
        <p className="section-sub">
          Have a custom order in mind, or just want to chat about yarn? Drop me a
          message — I read every single one!
        </p>

        <div className="contact-card">
          {submitted ? (
            <p className="form-success">
              Thank you so much! 🧶
              <br />
              I&rsquo;ll stitch a reply together and be in touch very soon.
            </p>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  className="form-input"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Priya"
                  required
                  autoComplete="name"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  className="form-input"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="I'd love a custom bunny in lavender and cream..."
                  required
                />
              </div>

              <button type="submit" className="btn form-btn">
                Send a Message ♥
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
