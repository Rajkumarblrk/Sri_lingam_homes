import Link from "next/link";

export default function ContactHero() {
  return (
    <section className="page-hero has-image">
      <div className="visual-photo is-mambalam hero-back">
        <img
          alt=""
          decoding="async"
          loading="lazy"
          src="https://www.srilingamhomes.com/img/upcoming-project-west-mambalam.jpg"
        />
      </div>
      <div className="container">
        <div className="breadcrumb">
          <Link href="/">HOME</Link> <span>／</span> CONTACT US
        </div>
        <span className="eyebrow">GET IN TOUCH</span>
        <h1>LET&apos;S TALK HOMES.</h1>
        <p className="page-intro">
          Questions about residences, project details or joint ventures? Reach the Sri Lingam Homes team.
        </p>
      </div>
    </section>
  );
}