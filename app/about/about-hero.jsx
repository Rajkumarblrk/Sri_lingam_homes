import Link from "next/link";

const IMG = "https://www.srilingamhomes.com/img";

export default function AboutHero() {
  return (
    <section className="page-hero has-image">
      <div className="visual-photo is-ashok hero-back">
        <img alt="" decoding="async" src={`${IMG}/upcoming-project-ashok-nagar.jpg`} />
      </div>
      <div className="container">
        <div className="breadcrumb">
          <Link href="/">HOME</Link> <span>／</span> ABOUT US
        </div>
        <span className="eyebrow">OUR STORY</span>
        <h1>BUILT ON TRUST.</h1>
        <p className="page-intro">
          Get to know the people, principles and construction experience behind Sri Lingam Homes.
        </p>
      </div>
    </section>
  );
}
