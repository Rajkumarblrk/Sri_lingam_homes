const benefits = [
  {
    symbol: "01",
    title: "FREE SITE VISIT",
    description: "Discuss your land and the initial development possibilities with the team.",
  },
  {
    symbol: "02",
    title: "FREE QUOTATION",
    description: "Explore a preliminary proposal for your property and requirements.",
  },
  {
    symbol: "03",
    title: "FREE FROM STRESS",
    description: "Work with experienced construction professionals through project planning.",
  },
];

export default function JvOverview() {
  return (
    <>
      <section className="section">
        <div className="container intro-grid">
          <div className="intro-media">
            <div className="visual-photo is-mambalam">
              <img
                alt="Residential construction by Sri Lingam Homes"
                decoding="async"
                loading="lazy"
                src="https://www.srilingamhomes.com/img/upcoming-project-west-mambalam.jpg"
              />
            </div>
            <div className="intro-stamp">
              <b>25+</b>
              <span>YEARS OF CONSTRUCTION EXPERIENCE</span>
            </div>
          </div>

          <div className="intro-copy">
            <span className="eyebrow">PARTNER WITH SRI LINGAM HOMES</span>
            <h2>
              Your home. <span className="gold-underline">Our commitment.</span>
            </h2>
            <p>
              Own a plot in Chennai? Sri Lingam Homes invites landowners to explore mutually
              beneficial joint venture developments.
            </p>
            <p>
              The company&apos;s existing offer highlights free site visits, free quotations and a
              hassle-free development experience. The commercial structure, approvals, construction
              responsibilities and legal terms are agreed case by case.
            </p>
            <a className="btn btn-dark" href="#jv-enquiry">
              TALK TO OUR TEAM{" "}
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section className="section feature-dark">
        <div className="container">
          <div className="section-head dark">
            <div>
              <span className="eyebrow">LANDOWNER SUPPORT</span>
              <h2>START WITH CONFIDENCE.</h2>
            </div>
          </div>

          <div className="jv-benefits">
            {benefits.map((item) => (
              <div className="jv-benefit" key={item.symbol}>
                <span className="symbol">{item.symbol}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}