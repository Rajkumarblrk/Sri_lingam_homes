export default function ContactMap() {
  return (
    <section className="section map-section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">FIND US</span>
            <h2>
              IN THE HEART OF <span className="gold-underline">ASHOK NAGAR.</span>
            </h2>
          </div>
        </div>

        <div className="map-frame">
          <iframe
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=No.2%2019th%20Street%205th%20Avenue%20Ashok%20Nagar%20Chennai%20600083&output=embed"
            title="Sri Lingam Homes office location in Ashok Nagar, Chennai"
          />
        </div>

        <p style={{ margin: "12px 0 0", fontSize: 12 }}>
          <a
            className="text-link"
            href="https://www.google.com/maps/search/?api=1&query=Sri+Lingam+Homes+Ashok+Nagar+Chennai"
            rel="noopener"
            target="_blank"
          >
            OPEN GOOGLE MAPS ↗
          </a>
        </p>
      </div>
    </section>
  );
}