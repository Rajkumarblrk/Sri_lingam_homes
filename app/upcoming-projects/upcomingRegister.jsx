"use client";

import { useState } from "react";

const preferences = [
  "West Mambalam Residences (2 & 3 BHK)",
  "Ashok Nagar Residences (3 BHK)",
  "Ashok Nagar Boutique Enclave",
  "Any Upcoming 2 BHK in Chennai",
  "Any Upcoming 3 BHK in Chennai",
];

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="M4 12h15m-6-6 6 6-6 6" />
  </svg>
);

export default function UpcomingRegister() {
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
      "I would like priority updates on your upcoming projects.",
      `Name: ${data.get("name") || ""}`,
      `Phone: ${phone}`,
      `Email: ${data.get("email") || "Not provided"}`,
      `Project Preference: ${data.get("interest") || ""}`,
      `Preferred Budget / Timeline: ${data.get("location") || "Not provided"}`,
      `Notes: ${data.get("message") || "Please share floor plans and launch details."}`,
    ].join("\n");

    const url = `https://wa.me/919841133340?text=${encodeURIComponent(message)}`;
    setFeedback("WhatsApp will open with your priority registration ready for sending.");

    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
  };

  return (
    <section className="section enquiry-section" id="upcoming-enquiry">
      <div className="container lead-grid">
        <div className="lead-copy">
          <span className="eyebrow">PRIORITY ACCESS</span>
          <h2>REGISTER FOR PRE-LAUNCH DETAILS.</h2>
          <p>
            Be the first to receive floor plans, unit availability, and site-visit schedules for our
            upcoming residential projects in West Mambalam and Ashok Nagar.
          </p>
          <div className="lead-contact">
            <small>Speak with our sales desk</small>
            <a href="tel:+919841133340">+91 98411 33340</a>
          </div>
        </div>

        <div className="form-panel">
          <h3>EARLY INTEREST REGISTRATION</h3>
          <p className="subcopy">Share your preferred locality and apartment size below.</p>
          <form className="whatsapp-form" data-form-context="upcoming" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="up-name">Your name *</label>
                <input
                  autoComplete="name"
                  id="up-name"
                  maxLength={90}
                  name="name"
                  placeholder="Full name"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="up-phone">Phone number *</label>
                <input
                  autoComplete="tel"
                  id="up-phone"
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
                <label htmlFor="up-email">Email address</label>
                <input
                  autoComplete="email"
                  id="up-email"
                  name="email"
                  placeholder="you@example.com"
                  type="email"
                />
              </div>
              <div className="form-field">
                <label htmlFor="up-interest">Upcoming project *</label>
                <select id="up-interest" name="interest" required defaultValue="">
                  <option disabled value="">
                    Select preferred project
                  </option>
                  {preferences.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div className="form-field full">
                <label htmlFor="up-location">Preferred timeline / budget range</label>
                <input
                  id="up-location"
                  maxLength={120}
                  name="location"
                  placeholder="e.g. Moving in 2027"
                />
              </div>
              <div className="form-field full">
                <label htmlFor="up-message">Specific requirements</label>
                <textarea
                  id="up-message"
                  name="message"
                  placeholder="Preferred floor, facing, or questions for our team..."
                />
              </div>
            </div>

            <button className="btn btn-dark" type="submit">
              REGISTER ON WHATSAPP <Arrow />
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