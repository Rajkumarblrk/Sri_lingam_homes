import Link from "next/link";

export default function CompletedHero() {
  return (
    <section className="page-hero has-image">
      <div className="visual-photo is-blue hero-back">
        <img
          alt=""
          decoding="async"
          loading="lazy"
          src="https://www.srilingamhomes.com/img/hom-completed/2.jpg"
        />
      </div>
      <div className="container">
        <div className="breadcrumb">
          <Link href="/">HOME</Link> <span>／</span> COMPLETED PROJECTS
        </div>
        <span className="eyebrow">OUR COMPLETED WORK</span>
        <h1>A LEGACY YOU CAN SEE.</h1>
        <p className="page-intro">
          Projects and residential developments completed by Sri Lingam Homes across Chennai.
        </p>
      </div>
    </section>
  );
}