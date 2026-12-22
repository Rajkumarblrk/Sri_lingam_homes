import Link from "next/link";

const steps = [
  ["Project planning", "Tell us what you need. We discuss your property goals, location and project considerations."],
  ["General contract", "Our experienced team helps shape the construction approach and next steps."],
  ["Build home", "Construction experience, committed teamwork and attention to delivery."],
];

const banks = ["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank", "Bank of Baroda", "PNB", "Kotak", "LIC Housing", "Bajaj Finserv", "Tata Capital"];

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="M4 12h15m-6-6 6 6-6 6" />
  </svg>
);

export default function Services() {
  return (
    <>
      <section className="h-land">
        <div className="container h-land-grid">
          <div data-reveal="left">
            <h2>Your land. Our expertise. One vision.</h2>
            <p>Have land in Chennai? Explore a joint venture with a construction partner that has decades of local experience.</p>
            <ul className="h-chips">
              <li>Free site visit</li><li>Free quotation</li><li>Less stress</li>
            </ul>
            <Link className="btn btn-gold" href="/joint-venture">Discuss a joint venture <Arrow /></Link>
          </div>
          <svg className="h-plot" data-reveal="right" viewBox="0 0 420 340" aria-hidden="true">
            <path pathLength="1" d="M40 60L330 30L390 290L70 310Z" />
            <path pathLength="1" d="M110 110L285 92L322 243L128 256Z" />
            <path pathLength="1" d="M170 103L190 252M118 175L305 162M230 169L240 248" />
            <path pathLength="1" d="M40 60L110 110M330 30L285 92M390 290L322 243M70 310L128 256" />
          </svg>
        </div>
      </section>

      <section className="h-steps">
        <div className="container">
          <h2 data-reveal="up">From a plan to a place called home</h2>
          <ol data-reveal="steps">
            {steps.map(([title, text], i) => (
              <li key={title} style={{ "--delay": `${0.2 + i * 0.35}s` }}>
                <b>{i + 1}</b>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="h-offers">
        <div className="container h-offers-grid">
          <div data-reveal="left">
            <h3>Construct your dream from <span>₹2,200*</span></h3>
            <p>Per sq. ft. construction rate originally advertised on the existing Sri Lingam Homes website. Ask the team for current specifications and pricing.</p>
          </div>
          <div data-reveal="right">
            <h3>Early bird savings up to <span>₹10 lakhs*</span></h3>
            <p>Previously advertised. Eligibility and current validity are unconfirmed, so please verify with our team.</p>
          </div>
        </div>
      </section>

      <section className="h-banks" aria-labelledby="banks-title">
        <h2 id="banks-title">Financing options mentioned by the company</h2>
        <div className="h-run h-run-reverse">
          <div className="h-track">
            {[0, 1].map((copy) => (
              <ul aria-hidden={copy === 1 ? true : undefined} key={copy}>
                {banks.map((bank) => <li key={bank}>{bank}</li>)}
              </ul>
            ))}
          </div>
        </div>
        <p>Finance options, eligibility and lender arrangements are subject to independent confirmation.</p>
      </section>
    </>
  );
}