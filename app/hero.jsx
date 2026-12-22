"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Slide 2 text is assumed (the original lives in site.js). Edit as needed.
const slides = [
  {
    theme: "is-mambalam",
    image: "https://www.srilingamhomes.com/img/upcoming-project-west-mambalam.jpg",
    alt: "Sri Lingam Homes West Mambalam architectural building elevation",
    title: "West Mambalam Residences",
    sub: "2 & 3 BHK homes",
  },
  {
    theme: "is-ashok",
    image: "https://www.srilingamhomes.com/img/upcoming-project-ashok-nagar.jpg",
    alt: "Sri Lingam Homes Ashok Nagar architectural building elevation",
    title: "Ashok Nagar Residences",
    sub: "3 BHK homes",
  },
];

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="M4 12h15m-6-6 6 6-6 6" />
  </svg>
);

export default function Hero() {
  const [{ index, previous, direction }, setSlide] = useState({ index: 0, previous: null, direction: 1 });
  const [paused, setPaused] = useState(false);
  const [type, setType] = useState("/projects");
  const [location, setLocation] = useState("/projects#west-mambalam");
  const router = useRouter();

  const go = (next, step) =>
    setSlide((s) => {
      const target = (next + slides.length) % slides.length;
      return target === s.index ? s : { index: target, previous: s.index, direction: step };
    });
  const explore = () => router.push(type === "/projects" ? location : type);

  return (
    <>
      <section className="h-hero">
        <div className="h-hero-copy">
          <h1>
            <span className="h-line"><span>Homes built</span></span>
            <span className="h-line"><span>on trust.</span></span>
          </h1>
          <p>
            For over 25 years, Sri Lingam Homes has delivered thoughtfully planned homes and quality
            construction across Chennai.
          </p>
          <div className="h-actions">
            <Link className="btn btn-gold" href="/projects">Explore projects <Arrow /></Link>
            <Link className="btn btn-outline-light" href="/about">Our story <Arrow /></Link>
          </div>
        </div>

        <div className={`h-slider${paused ? " is-paused" : ""}`} aria-roledescription="carousel" aria-label="Featured residences">
          {slides.map((slide, i) => (
            <div
              aria-hidden={i !== index}
              className={`h-slide ${i === index ? "is-active" : i === previous ? "is-previous" : ""} ${direction < 0 ? "from-left" : ""}`}
              key={slide.title}
            >
              <div className={`visual-photo ${slide.theme}`}>
                <img alt={slide.alt} src={slide.image} decoding="async" />
              </div>
              <div className="h-caption">
                <strong>{slide.title}</strong>
                <span>{slide.sub}</span>
              </div>
            </div>
          ))}

          <div className="h-controls">
            <div className="h-bars">
              {slides.map((slide, i) => (
                <button
                  aria-label={`Show ${slide.title}`}
                  aria-current={i === index}
                  className={`h-bar${i === index ? " is-active" : ""}`}
                  key={slide.title}
                  type="button"
                  onClick={() => go(i, i > index ? 1 : -1)}
                >
                  <i onAnimationEnd={i === index ? () => go(index + 1, 1) : undefined} />
                </button>
              ))}
            </div>
            <button aria-label="Previous residence" className="h-ctl" type="button" onClick={() => go(index - 1, -1)}>‹</button>
            <button aria-label={paused ? "Play slides" : "Pause slides"} className="h-ctl" type="button" onClick={() => setPaused((p) => !p)}>
              {paused ? "▶" : "❚❚"}
            </button>
            <button aria-label="Next residence" className="h-ctl" type="button" onClick={() => go(index + 1, 1)}>›</button>
          </div>
        </div>
      </section>

      <div className="h-finder">
        <div className="container h-finder-inner">
          <label htmlFor="quick-type">I&apos;m interested in</label>
          <select id="quick-type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="/projects">buying a residence</option>
            <option value="/joint-venture">a joint venture for my land</option>
            <option value="/contact">construction services</option>
          </select>
          {type === "/projects" && (
            <>
              <label htmlFor="quick-loc">in</label>
              <select id="quick-loc" value={location} onChange={(e) => setLocation(e.target.value)}>
                <option value="/projects#west-mambalam">West Mambalam</option>
                <option value="/projects#ashok-nagar">Ashok Nagar</option>
                <option value="/projects">any location</option>
              </select>
            </>
          )}
          <button className="btn btn-dark" type="button" onClick={explore}>Explore now <Arrow /></button>
        </div>
      </div>
    </>
  );
}