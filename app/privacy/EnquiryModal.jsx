"use client";

import { useEffect, useRef, useState } from "react";

const INTEREST_OPTIONS = [
  "2 BHK Apartment",
  "3 BHK Apartment",
  "West Mambalam Project",
  "Ashok Nagar Project",
  "Joint Venture / Landowner",
  "Construction Services",
  "General Enquiry",
];

export default function EnquiryModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const interest = String(formData.get("interest") || "").trim();
    const location = String(formData.get("location") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const lines = [
      "Hello Sri Lingam Homes, I would like to enquire:",
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `Interested In: ${interest}`,
      location ? `Preferred Location: ${location}` : null,
      message ? `Message: ${message}` : null,
    ].filter(Boolean);

    const waUrl = `https://wa.me/919841133340?text=${encodeURIComponent(lines.join("\n"))}`;
    setFeedback("Opening WhatsApp with your pre-filled enquiry...");
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      className="modal"
      id="enquiry-modal"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="modal-head">
        <div>
          <h2 id="modal-title">TELL US WHAT YOU NEED.</h2>
          <p>Our team will help you with the next step.</p>
        </div>
        <button
          aria-label="Close enquiry"
          className="modal-close"
          type="button"
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <div className="modal-content">
        <div className="form-panel">
          <form className="whatsapp-form" data-form-context="modal" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="modal-name">Your name *</label>
                <input
                  autoComplete="name"
                  id="modal-name"
                  maxLength={90}
                  name="name"
                  placeholder="Full name"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="modal-phone">Phone number *</label>
                <input
                  autoComplete="tel"
                  id="modal-phone"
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
                <label htmlFor="modal-email">Email address</label>
                <input
                  autoComplete="email"
                  id="modal-email"
                  name="email"
                  placeholder="you@example.com"
                  type="email"
                />
              </div>

              <div className="form-field">
                <label htmlFor="modal-interest">I&apos;m interested in *</label>
                <select defaultValue="" id="modal-interest" name="interest" required>
                  <option disabled value="">
                    Select your requirement
                  </option>
                  {INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field full">
                <label htmlFor="modal-location">Preferred area / location</label>
                <input
                  id="modal-location"
                  maxLength={120}
                  name="location"
                  placeholder="e.g. Ashok Nagar, Chennai"
                />
              </div>

              <div className="form-field full">
                <label htmlFor="modal-message">Message / preferred contact time</label>
                <textarea
                  id="modal-message"
                  name="message"
                  placeholder="Tell us a little about your requirements..."
                />
              </div>
            </div>

            <button className="btn btn-dark" type="submit">
              CONTINUE TO WHATSAPP{" "}
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M4 12h15m-6-6 6 6-6 6"></path>
              </svg>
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
    </dialog>
  );
}