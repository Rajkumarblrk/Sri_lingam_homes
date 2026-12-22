export default function ContactDetails() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">CONTACT DETAILS</span>
            <h2>
              REAL PEOPLE. <span className="gold-underline">REAL CONVERSATIONS.</span>
            </h2>
          </div>
        </div>

        <div className="contact-info-grid">
          <div className="contact-card">
            <div className="icon">⌖</div>
            <h3>VISIT OUR OFFICE</h3>
            <p>
              No. 2, 19th Street, 5th Avenue,
              <br />
              Ashok Nagar, Chennai – 600083,
              <br />
              Tamil Nadu, India.
            </p>
          </div>

          <div className="contact-card">
            <div className="icon">☎</div>
            <h3>GIVE US A CALL</h3>
            <p>
              <a href="tel:+919841133340">+91 98411 33340</a>
              <br />
              <a href="tel:+914423700957">044 2370 0957</a>
            </p>
          </div>

          <div className="contact-card">
            <div className="icon">✉</div>
            <h3>DROP US AN EMAIL</h3>
            <p>
              <a href="mailto:srilingamhomes@gmail.com">srilingamhomes@gmail.com</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}