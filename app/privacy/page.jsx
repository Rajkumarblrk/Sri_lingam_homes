"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "../header";
import EnquiryModal from "./EnquiryModal";
import Footer from "../footer";

export default function PrivacyPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <>
      <a className="skip" href="#main">
        Skip to main content
      </a>

      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />

      <main id="main">
        <section className="page-hero has-image">
          <div className="visual-photo is-mambalam hero-back">
            <img
              alt=""
              decoding="async"
              loading="lazy"
              src="https://www.srilingamhomes.com/img/upcoming-project-west-mambalam.jpg"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
          <div className="container">
            <div className="breadcrumb">
              <Link href="/">HOME</Link> <span>／</span> PRIVACY
            </div>
            <span className="eyebrow">PRIVACY</span>
            <h1>YOUR INFORMATION MATTERS.</h1>
            <p className="page-intro">
              A straightforward note about the enquiry interactions in this HTML demonstration.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container" style={{ maxWidth: "800px" }}>
            <h2>PRIVACY INFORMATION</h2>
            <p>
              This website is an HTML design prototype. Enquiry forms collect information in your
              browser solely to pre-fill a WhatsApp message. No form data is sent to our server or
              stored by the prototype. You decide whether to send the message in WhatsApp, which is
              subject to WhatsApp&apos;s own privacy practices.
            </p>
            <p>
              When this website is deployed for Sri Lingam Homes, the company must review and publish
              its own final privacy notice describing cookies, analytics, contact data handling and
              retention, any form backend and relevant consent requirements.
            </p>
            <p>
              For enquiries, contact{" "}
              <a href="mailto:srilingamhomes@gmail.com">srilingamhomes@gmail.com</a>.
            </p>
          </div>
        </section>
      </main>

      <Footer />

      <EnquiryModal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </>
  );
}