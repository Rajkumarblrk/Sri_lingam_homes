"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const residences = [
  {
    href: "/projects#west-mambalam",
    title: "West Mambalam, Tower B",
    status: "Listed as ongoing",
    details: "2 & 3 BHK · Covered car parking · Automatic lift",
    floors: 5,
    bays: 4,
  },
  {
    href: "/projects#ashok-nagar",
    title: "Ashok Nagar Residences",
    status: "Featured project",
    details: "3 BHK · Covered car parking · Automatic lift",
    floors: 4,
    bays: 3,
  },
  {
    href: "/projects#west-mambalam",
    title: "West Mambalam, Tower A",
    status: "Sold out on source site",
    details: "Premium 2 & 3 BHK homes",
    floors: 5,
    bays: 3,
  },
];

const advantages = [
  ["Wide range of properties", "Residential options across established Chennai localities."],
  ["Trusted by thousands", "Over 1,000 happy customers reported by Sri Lingam Homes."],
  ["Financing made easy", "Explore financing possibilities for your property journey."],
  ["Close to you", "A Chennai-based team rooted in local market knowledge."],
];

const completed = [
  { name: "Ramapuram", theme: "is-completed", id: 1 },
  { name: "Ashok Nagar", theme: "is-blue", id: 2 },
  { name: "Kodambakkam", theme: "is-completed", id: 3 },
  { name: "Adyar", theme: "is-ashok", id: 4 },
];

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="M4 12h15m-6-6 6 6-6 6" />
  </svg>
);

// Counts up once when it scrolls into view.
function Count({ to, plus, group = true }) {
  const ref = useRef(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(Math.max((now - start) / 1400, 0), 1);
        setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  return <strong ref={ref}>{group ? value.toLocaleString("en-IN") : value}{plus && "+"}</strong>;
}

// A building elevation that draws itself from the ground up.
function Elevation({ floors, bays }) {
  const width = bays * 70 + 30;
  const left = (420 - width) / 2;
  const floorHeight = 52;
  const top = 340 - floors * floorHeight;
  const line = (d, delay, key) => (
    <path d={d} key={key} pathLength="1" style={{ animationDelay: `${delay}s` }} />
  );
  const box = (x, y, w, h) => `M${x} ${y + h}V${y}H${x + w}V${y + h}Z`;

  return (
    <svg className="h-elevation" viewBox="0 0 420 370" aria-hidden="true">
      {line("M10 340H410", 0)}
      {Array.from({ length: floors }, (_, f) => {
        const y = 340 - (f + 1) * floorHeight;
        const delay = 0.2 + f * 0.22;
        return (
          <g key={f}>
            {line(box(left, y, width, floorHeight), delay)}
            {Array.from({ length: bays }, (_, b) => {
              const x = left + 30 + b * 70;
              if (f === 0) return line(box(x - 6, y + 14, 52, 38), delay + 0.15 + b * 0.05, b);
              return (
                <g key={b}>
                  {line(box(x, y + 10, 40, 30), delay + 0.15 + b * 0.05)}
                  {line(`M${x + 20} ${y + 10}v30M${x - 6} ${y + 42}h52`, delay + 0.3 + b * 0.05)}
                </g>
              );
            })}
          </g>
        );
      })}
      {line(`M${left - 10} ${top}H${left + width + 10}M${left + 25} ${top}v-24h70v24`, 0.4 + floors * 0.22)}
    </svg>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(0);
  const [running, setRunning] = useState(true);
  const current = residences[selected];

  return (
    <>
      <section className="h-legacy">
        <div className="container h-legacy-grid">
          <h2 data-reveal="left">Your home.<br />Our commitment.</h2>
          <div data-reveal="right">
            <p>
              Established in 1999, Sri Lingam Homes was founded with a clear purpose: deliver quality
              construction and help people turn the dream of owning a home into reality.
            </p>
            <ul className="h-points">
              {["Experienced technical team", "Quality-driven construction", "Homes across Chennai", "Customer-first approach"].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Link className="btn btn-dark" href="/about">Get to know us <Arrow /></Link>
          </div>
        </div>
        <dl className="container h-figures" data-reveal="up">
          <div><dt>Year established</dt><dd><Count to={1999} group={false} /></dd></div>
          <div><dt>Projects delivered</dt><dd><Count to={80} plus /></dd></div>
          <div><dt>Happy customers</dt><dd><Count to={1000} plus /></dd></div>
          <div><dt>Years of building trust</dt><dd><Count to={25} plus /></dd></div>
        </dl>
      </section>

      <section className="h-register">
        <div className="container">
          <h2 data-reveal="left">Choose your next address</h2>
          <div className="h-register-grid">
            <div data-reveal="left">
              {residences.map((item, i) => (
                <div className={`h-row${i === selected ? " is-open" : ""}`} key={item.title}>
                  <h3>
                    <button aria-expanded={i === selected} className="h-row-head" type="button" onClick={() => setSelected(i)}>
                      <span>{item.title}</span>
                      <em>{item.status}</em>
                    </button>
                  </h3>
                  <div className="h-row-body">
                    <div inert={i !== selected ? true : undefined}>
                      <p>{item.details}</p>
                      <Link className="btn btn-gold" href={item.href}>View project <Arrow /></Link>
                    </div>
                  </div>
                </div>
              ))}
              <p className="h-note">Project statuses come from the existing website. Please enquire to confirm status, pricing and availability.</p>
              <Link className="btn btn-outline-light" href="/projects">View all projects <Arrow /></Link>
            </div>
            <figure className="h-sheet" data-reveal="right">
              <Elevation key={selected} floors={current.floors} bays={current.bays} />
              <figcaption>
                <strong>{current.title}</strong>
                <span>Illustrative drawing, not the approved plan</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="h-promise">
        <div className="container h-promise-grid">
          <div data-reveal="left">
            <h2>Strong foundations. Stronger relationships.</h2>
            <p>Full-service support, dependable expertise and a commitment to creating homes that deliver lasting value.</p>
            <Link className="btn btn-dark" href="/about">Our philosophy <Arrow /></Link>
          </div>
          <ul>
            {advantages.map(([title, text], i) => (
              <li data-reveal="right" key={title} style={{ "--delay": `${i * 0.1}s` }}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="h-history">
        <div className="container h-history-head" data-reveal="up">
          <div>
            <h2>A history of delivery</h2>
            <p>Completed developments from across Chennai.</p>
          </div>
          <button aria-pressed={!running} className="btn btn-outline-light" type="button" onClick={() => setRunning((r) => !r)}>
            {running ? "Pause slides" : "Play slides"}
          </button>
        </div>
        <div className={`h-run${running ? "" : " is-paused"}`}>
          <div className="h-track">
            {[0, 1].map((copy) => (
              <ul aria-hidden={copy === 1 ? true : undefined} key={copy}>
                {/* The list is repeated so wide screens never show a gap. */}
                {[...completed, ...completed].map((item, i) => {
                  const extra = copy === 1 || i >= completed.length;
                  return (
                    <li aria-hidden={extra || undefined} key={`${item.name}-${i}`}>
                      <Link href="/completed-projects" tabIndex={extra ? -1 : undefined}>
                        <div className={`visual-photo ${item.theme}`}>
                          <img
                            alt={`Sri Lingam Homes completed project in ${item.name}`}
                            decoding="async"
                            src={`https://www.srilingamhomes.com/img/hom-completed/${item.id}.jpg`}
                          />
                        </div>
                        <strong>{item.name}</strong>
                        <span>Completed development</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
        <div className="container h-history-foot">
          <Link className="btn btn-dark" href="/completed-projects">See our completed work <Arrow /></Link>
        </div>
      </section>
    </>
  );
}