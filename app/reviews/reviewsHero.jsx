import Link from "next/link";

const highlights = [
  ["1,000+", "HAPPY CUSTOMERS"],
  ["80+", "COMPLETED PROJECTS"],
  ["1999", "ESTABLISHED IN CHENNAI"],
  ["25+ YRS", "OF BUILDING TRUST"],
];

export default function ReviewsHero() {
  return (
    <>
      <section className="page-hero has-image">
        <div className="visual-photo is-ashok hero-back">
          <img
            alt=""
            decoding="async"
            loading="lazy"
            src="https://www.srilingamhomes.com/img/upcoming-project-ashok-nagar.jpg"
          />
        </div>
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">HOME</Link> <span>／</span> CUSTOMER REVIEWS
          </div>
          <span className="eyebrow">HOMEOWNER &amp; LANDOWNER FEEDBACK</span>
          <h1>TRUSTED ACROSS CHENNAI.</h1>
          <p className="page-intro">
            Reflections from families and property owners on working with Sri Lingam Homes across
            Chennai since 1999.
          </p>
        </div>
      </section>

      <section aria-label="Customer highlights" className="stats-band">
        <div className="container stats-row">
          {highlights.map(([value, label]) => (
            <div className="stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}