"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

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

export default function Footer() {
  const [feedback, setFeedback] = useState("");

  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const closeModal = () => document.getElementById("enquiry-modal")?.close();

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
    <>
      <section className="bottom-cta">
        <div className="container bottom-cta-inner">
          <div>
            <span className="eyebrow">Your next move starts here</span>
            <h2>LET'S BUILD YOUR FUTURE.</h2>
          </div>
          <Link className="btn btn-dark" href="/contact">SPEAK TO OUR TEAM <Arrow /></Link>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link className="brand" href="/">
                <img alt="Sri Lingam Homes Pvt. Ltd. — Building Dreams Since 1999" src="/assets/img/sri-lingam-homes-footer-logo.png" />
              </Link>
              <p>
                Building quality homes and enduring relationships across Chennai since 1999. Proudly rooted in trust,
                construction expertise and customer commitment.
              </p>
            </div>
            <div>
              <h4>Explore</h4>
              <div className="footer-links">
                <Link href="/">Home</Link>
                <Link href="/about">About Us</Link>
                <Link href="/projects">Our Projects</Link>
                <Link href="/joint-venture">Joint Venture</Link>
              </div>
            </div>
            <div>
              <h4>Projects</h4>
              <div className="footer-links">
                <Link href="/projects?tab=ongoing">Ongoing Projects</Link>
                <Link href="/projects?tab=upcoming">Upcoming Projects</Link>
                <Link href="/completed-projects">Completed Projects</Link>
                <Link href="/projects#west-mambalam">West Mambalam</Link>
                <Link href="/projects#ashok-nagar">Ashok Nagar</Link>
              </div>
            </div>
            <div className="footer-contact">
              <h4>Contact</h4>
              <p>No. 2, 19th Street, 5th Avenue,<br />Ashok Nagar, Chennai – 600083,<br />Tamil Nadu, India.</p>
              <p>
                <a href="tel:+919841133340">+91 98411 33340</a><br />
                <a href="tel:+914423700957">044 2370 0957</a><br />
                <a href="mailto:srilingamhomes@gmail.com">srilingamhomes@gmail.com</a>
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {year} Sri Lingam Homes Pvt. Ltd. All rights reserved.</span>
            <span>
              <Link href="/privacy">Privacy</Link> {"\u00a0"} · {"\u00a0"} Design preview — project details and availability subject to confirmation
            </span>
          </div>
        </div>
      </footer>

      <div className="float-actions">
        <a aria-label="Call Sri Lingam Homes" className="float-call" href="tel:+919841133340">
          <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M22 16.7v3.1a2 2 0 0 1-2.2 2A19.6 19.6 0 0 1 2.2 4.2 2 2 0 0 1 4.2 2H7.3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 5.9 5.9l1.4-1.4a2 2 0 0 1 2.1-.5c.9.4 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
          </svg>
        </a>
        <a
          aria-label="Chat on WhatsApp"
          className="float-wa"
          href="https://wa.me/919841133340?text=Hello%20Sri%20Lingam%20Homes%2C%20I%20would%20like%20details%20about%20your%20properties."
          rel="noopener"
          target="_blank"
        >
          <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.1 3.9A11 11 0 0 0 2.7 17L1 23l6.2-1.6A11 11 0 1 0 20.1 3.9Zm-8.1 17a9 9 0 0 1-4.7-1.3l-.3-.2-3 .8.8-2.9-.2-.3A9 9 0 1 1 12 20.9Zm5-6.7c-.3-.1-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.2-.2.3-.7.9-.9 1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1.1-1.1 2.6s1.1 3.1 1.2 3.3c.2.2 2.1 3.4 5.2 4.7 2.5 1.1 3 1 3.6.9.6-.1 1.6-.7 1.8-1.4.2-.7.2-1.4.2-1.5-.1-.1-.3-.2-.5-.4Z" />
          </svg>
        </a>
      </div>

      <dialog
        aria-labelledby="modal-title"
        className="modal"
        id="enquiry-modal"
        onClick={(e) => e.target === e.currentTarget && closeModal()}
      >
        <div className="modal-head">
          <div>
            <h2 id="modal-title">TELL US WHAT YOU NEED.</h2>
            <p>Our team will help you with the next step.</p>
          </div>
          <button aria-label="Close enquiry" className="modal-close" type="button" onClick={closeModal}>×</button>
        </div>
        <div className="modal-content">
          <div className="form-panel">
            <form className="whatsapp-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="modal-name">Your name *</label>
                  <input autoComplete="name" id="modal-name" maxLength={90} name="name" placeholder="Full name" required />
                </div>
                <div className="form-field">
                  <label htmlFor="modal-phone">Phone number *</label>
                  <input autoComplete="tel" id="modal-phone" inputMode="tel" maxLength={20} minLength={10} name="phone" placeholder="+91 98765 43210" required type="tel" />
                </div>
                <div className="form-field">
                  <label htmlFor="modal-email">Email address</label>
                  <input autoComplete="email" id="modal-email" name="email" placeholder="you@example.com" type="email" />
                </div>
                <div className="form-field">
                  <label htmlFor="modal-interest">I'm interested in *</label>
                  <select id="modal-interest" name="interest" required defaultValue="">
                    <option disabled value="">Select your requirement</option>
                    {interests.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </div>
                <div className="form-field full">
                  <label htmlFor="modal-location">Preferred area / location</label>
                  <input id="modal-location" maxLength={120} name="location" placeholder="e.g. Ashok Nagar, Chennai" />
                </div>
                <div className="form-field full">
                  <label htmlFor="modal-message">Message / preferred contact time</label>
                  <textarea id="modal-message" name="message" placeholder="Tell us a little about your requirements..." />
                </div>
              </div>
              <button className="btn btn-dark" type="submit">CONTINUE TO WHATSAPP <Arrow /></button>
              <p className="form-disclaimer">
                This demo form prepares a WhatsApp message. You control sending it in WhatsApp; no details are stored on this website.
              </p>
              <p aria-live="polite" className="form-feedback">{feedback}</p>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
}