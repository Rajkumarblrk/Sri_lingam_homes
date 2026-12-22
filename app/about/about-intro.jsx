import Link from "next/link";
import AboutValues from "./about-values";

const IMG = "https://www.srilingamhomes.com/img";

export default function AboutIntro() {
  return (
    <section className="section">
      <div className="container intro-grid">
        <div className="intro-media">
          <div className="visual-photo is-mambalam">
            <img
              alt="Residential construction by Sri Lingam Homes West Mambalam"
              decoding="async"
              loading="lazy"
              src={`${IMG}/upcoming-project-west-mambalam.jpg`}
            />
          </div>
          <div className="intro-stamp"><b>80+</b><span>SUCCESSFUL PROJECTS IN CHENNAI</span></div>
        </div>
        <div className="intro-copy">
          <span className="eyebrow">ABOUT SRI LINGAM HOMES</span>
          <h2>Your home. <span className="gold-underline">Our commitment.</span></h2>
          <p>
            Sri Lingam Homes was established in 1999 with the motive of providing quality construction and
            helping families fulfil their dream of owning a home.
          </p>
          <p>
            With more than 80 successful projects completed in Chennai, the company continues to look ahead to
            new possibilities.
          </p>
          <p>
            Our foundation is simple: build with purpose, work with experienced professionals and value the
            relationships earned through every project.
          </p>
          <Link className="btn btn-dark" href="/projects">
            EXPLORE OUR WORK{" "}
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M4 12h15m-6-6 6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
      <AboutValues />
    </section>
  );
}
