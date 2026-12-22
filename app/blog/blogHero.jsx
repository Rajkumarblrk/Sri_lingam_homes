import Link from "next/link";

export default function BlogHero() {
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
          <Link href="/">HOME</Link> <span>／</span> BLOG &amp; INSIGHTS
        </div>
        <span className="eyebrow">INSIGHTS &amp; GUIDES</span>
        <h1>BUILDING SMARTER IN CHENNAI.</h1>
        <p className="page-intro">
          Practical home-buying advice, neighbourhood spotlights, and joint venture guides from over
          25 years of residential construction experience.
        </p>
      </div>
    </section>
  );
}