"use client";

import { useState } from "react";

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="M4 12h15m-6-6 6 6-6 6" />
  </svg>
);

export default function JvEnquiry() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const phone = String(data.get("phone") || "").trim();

    if (phone.replace(/\D/g, "").length < 10) {
      setFeedback("Please enter a valid phone number with at least 10 digits.");
      form.elements.phone.focus();
      return;
    }

    const message = [
      "Hello Sri Lingam Homes,",
      "I would like to enquire about a joint venture / land opportunity.",
      `Name: ${data.get("name") || ""}`,
      `Phone: ${phone}`,
      `Email: ${data.get("email") || "Not provided"}`,
      `Interest: ${data.get("interest") || ""}`,
      `Land Location / Area: ${data.get("location") || "Not provided"}`,
      `Details / Preferred Time: ${data.get("message") || "Please contact me."}`,
    ].join("\n");

    const url = `https://wa.me/919841133340?text=${encodeURIComponent(message)}`;
    setFeedback("WhatsApp will open with your message ready for review and sending.");

    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
  };

  return (
    <section className="section enquiry-section" id="jv-enquiry">
      <div className="container lead-grid">
        <div className="lead-copy">
          <span className="eyebrow">LET US KNOW YOUR LAND</span>
          <h2>LET&apos;S DISCUSS THE POSSIBILITIES.</h2>
          <p>
            Share your details and land location. Our team can discuss the suitability of a joint
            venture and the next steps.
          </p>
          <div className="lead-contact">
            <small>Speak to us directly</small>
            <a href="tel:+919841133340">+91 98411 33340</a>
          </div>
        </div>

        <div className="form-panel">
          <h3>LANDOWNER ENQUIRY</h3>
          <p className="subcopy">Introduce your property and get the conversation started.</p>
          <form className="whatsapp-form" data-form-context="jv" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="jv-name">Your name *</label>
                <input
                  autoComplete="name"
                  id="jv-name"
                  maxLength={90}
                  name="name"
                  placeholder="Full name"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="jv-phone">Phone number *</label>
                <input
                  autoComplete="tel"
                  id="jv-phone"
                  inputMode="tel"
                  maxLength={20}
                  minLength={10}
                  name="phone"
                  placeholder="+91 98765 43210"
                  required
                  type="tel"
                />
              </div>
              <div className="form-field">
                <label htmlFor="jv-email">Email address</label>
                <input
                  autoComplete="email"
                  id="jv-email"
                  name="email"
                  placeholder="you@example.com"
                  type="email"
                />
              </div>
              <div className="form-field">
                <label htmlFor="jv-interest">I&apos;m interested in *</label>
                <select id="jv-interest" name="interest" required defaultValue="Joint Venture / Landowner">
                  <option>Joint Venture / Landowner</option>
                  <option>Construction Services</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-field full">
                <label htmlFor="jv-location">Your land location / area</label>
                <input
                  id="jv-location"
                  maxLength={120}
                  name="location"
                  placeholder="e.g. Ashok Nagar, Chennai"
                />
              </div>
              <div className="form-field full">
                <label htmlFor="jv-message">Land details / preferred contact time</label>
                <textarea
                  id="jv-message"
                  name="message"
                  placeholder="Tell us a little about your requirements..."
                />
              </div>
            </div>

            <button className="btn btn-dark" type="submit">
              CONTINUE TO WHATSAPP <Arrow />
            </button>
            <p className="form-disclaimer">
              This demo form prepares a WhatsApp message. You control sending it in WhatsApp; no
              details are stored on this website.
            </p>
            <p aria-live="polite" className="form-feedback">
              {feedback}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}