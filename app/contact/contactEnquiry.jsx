"use client";

import { useState } from "react";

const interests = [
  "2 BHK Apartment",
  "3 BHK Apartment",
  "West Mambalam Project",
  "Ashok Nagar Project",
  "Joint Venture / Landowner",
  "Construction Services",
  "General Enquiry",
];

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="M4 12h15m-6-6 6 6-6 6" />
  </svg>
);

export default function ContactEnquiry() {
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
      "I would like to enquire about your services.",
      `Name: ${data.get("name") || ""}`,
      `Phone: ${phone}`,
      `Email: ${data.get("email") || "Not provided"}`,
      `Interest: ${data.get("interest") || ""}`,
      `Preferred / Land Location: ${data.get("location") || "Not provided"}`,
      `Message: ${data.get("message") || "Please contact me."}`,
    ].join("\n");

    const url = `https://wa.me/919841133340?text=${encodeURIComponent(message)}`;
    setFeedback("WhatsApp will open with your message ready for review and sending.");

    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
  };

  return (
    <section className="section enquiry-section">
      <div className="container lead-grid">
        <div className="lead-copy">
          <span className="eyebrow">WE ARE HERE TO HELP</span>
          <h2>YOUR NEXT HOME BEGINS WITH A CONVERSATION.</h2>
          <p>
            Tell us what you are looking for — 2 BHK, 3 BHK, an upcoming residential project,
            construction help or a landowner partnership.
          </p>
          <p>Complete the form to prepare a message to our team on WhatsApp.</p>
          <div className="lead-contact">
            <small>Prefer to call?</small>
            <a href="tel:+919841133340">+91 98411 33340</a>
          </div>
        </div>

        <div className="form-panel">
          <h3>ENQUIRE WITH US</h3>
          <p className="subcopy">Share your requirements below.</p>
          <form className="whatsapp-form" data-form-context="contact" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="contact-name">Your name *</label>
                <input
                  autoComplete="name"
                  id="contact-name"
                  maxLength={90}
                  name="name"
                  placeholder="Full name"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-phone">Phone number *</label>
                <input
                  autoComplete="tel"
                  id="contact-phone"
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
                <label htmlFor="contact-email">Email address</label>
                <input
                  autoComplete="email"
                  id="contact-email"
                  name="email"
                  placeholder="you@example.com"
                  type="email"
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-interest">I&apos;m interested in *</label>
                <select id="contact-interest" name="interest" required defaultValue="">
                  <option disabled value="">
                    Select your requirement
                  </option>
                  {interests.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div className="form-field full">
                <label htmlFor="contact-location">Preferred area / location</label>
                <input
                  id="contact-location"
                  maxLength={120}
                  name="location"
                  placeholder="e.g. Ashok Nagar, Chennai"
                />
              </div>
              <div className="form-field full">
                <label htmlFor="contact-message">Message / preferred contact time</label>
                <textarea
                  id="contact-message"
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