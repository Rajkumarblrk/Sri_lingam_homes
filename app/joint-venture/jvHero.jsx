import Link from "next/link";

export default function JvHero() {
  return (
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
          <Link href="/">HOME</Link> <span>／</span> JOINT VENTURE
        </div>
        <span className="eyebrow">LANDOWNERS &amp; PARTNERSHIPS</span>
        <h1>YOUR LAND. OUR EXPERTISE.</h1>
        <p className="page-intro">
          Discover joint venture possibilities with a Chennai construction company established in 1999.
        </p>
      </div>
    </section>
  );
}