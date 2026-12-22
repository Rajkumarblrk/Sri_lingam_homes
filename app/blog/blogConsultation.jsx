import Link from "next/link";

const topics = [
  {
    num: "01",
    title: "Explore Ongoing Homes",
    text: "View current 2 & 3 BHK residential developments in West Mambalam and Ashok Nagar.",
    href: "/projects",
    cta: "VIEW PROJECTS",
  },
  {
    num: "02",
    title: "Joint Venture for Landowners",
    text: "Have land in Chennai? Request a free site visit and preliminary development quotation.",
    href: "/joint-venture",
    cta: "EXPLORE JOINT VENTURE",
  },
  {
    num: "03",
    title: "Ask Our Technical Team",
    text: "Have a specific question about construction specifications, pricing, or home loans?",
    href: "/contact",
    cta: "CONTACT US",
  },
];

export default function BlogConsultation() {
  return (
    <section className="section feature-dark">
      <div className="container">
        <div className="section-head dark">
          <div>
            <span className="eyebrow">NEXT STEPS</span>
            <h2>PLANNING A HOME OR PROJECT IN CHENNAI?</h2>
          </div>
          <p>
            Connect directly with our team in Ashok Nagar for project details, site visits, or
            landowner consultations.
          </p>
        </div>

        <div className="jv-benefits">
          {topics.map((item) => (
            <div className="jv-benefit" key={item.num}>
              <span className="symbol">{item.num}</span>
              <h3>{item.title}</h3>
              <p style={{ marginBottom: 18 }}>{item.text}</p>
              <Link className="text-link" href={item.href} style={{ color: "#fff" }}>
                {item.cta} ↗
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}