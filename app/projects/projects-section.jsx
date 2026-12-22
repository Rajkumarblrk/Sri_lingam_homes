"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import UpcomingRegister from "../upcoming-projects/upcomingRegister";
import CompletedGallery from "../completed-projects/completedGallery";
import CompletedLocations from "../completed-projects/completedLocations";

const MAMBALAM = "https://www.srilingamhomes.com/img/upcoming-project-west-mambalam.jpg";
const ASHOK = "https://www.srilingamhomes.com/img/upcoming-project-ashok-nagar.jpg";

const featured = [
  {
    theme: "is-mambalam",
    image: MAMBALAM,
    area: "West Mambalam, Chennai",
    title: "West Mambalam · Tower B",
    summary: "Premium 2 & 3 BHK flats, covered car parking and an automatic lift.",
    status: "Listed as ongoing",
  },
  {
    theme: "is-copper",
    image: MAMBALAM,
    area: "West Mambalam, Chennai",
    title: "West Mambalam · Tower A",
    summary: "Premium 2 & 3 BHK residences with covered parking and automatic lift.",
    status: "Listed as sold out",
  },
  {
    theme: "is-ashok",
    image: ASHOK,
    area: "Ashok Nagar, Chennai",
    title: "Ashok Nagar Residences",
    summary: "Premium 3 BHK residences, covered car parking and automatic lift.",
    status: "Originally announced for June 2026",
  },
];

const tabs = [
  ["featured", "Featured"],
  ["ongoing", "Ongoing"],
  ["upcoming", "Upcoming"],
  ["completed", "Completed"],
];

const areas = [
  ["all", "All areas"],
  ["mambalam", "West Mambalam"],
  ["ashok", "Ashok Nagar"],
];

const anchors = { mambalam: "west-mambalam", ashok: "ashok-nagar" };

const notes = {
  featured:
    "These descriptions come from the original website and are not real-time availability confirmations. Contact the team for current status.",
  ongoing:
    "Please confirm construction progress, registration particulars, approved plans and availability with Sri Lingam Homes before making a decision.",
  upcoming:
    "Configurations, specifications and launch timelines are subject to statutory approvals and confirmation by the Sri Lingam Homes team.",
};

const areaOf = (project) =>
  project.areaKey || Object.keys(anchors).find((key) => project.area?.toLowerCase().includes(key));

// Sanity's ongoing and upcoming documents use different field names.
const fromOngoing = (p) => ({ ...p, title: p.title || p.name, summary: p.details });
const fromUpcoming = (p) => ({
  ...p,
  area: p.areaLabel,
  facts: [p.config, p.highlights].filter(Boolean).join(" · "),
});

export function ProjectsBoard({ tab, ongoing = null, upcoming = null, loading = false }) {
  const [area, setArea] = useState("all");
  const lists = {
    featured,
    ongoing: ongoing?.map(fromOngoing),
    upcoming: upcoming?.map(fromUpcoming),
  };
  const list = lists[tab];
  const visible = (list || []).filter((p) => area === "all" || areaOf(p) === area);
  const position = tabs.findIndex(([key]) => key === tab);
  const isCompleted = tab === "completed";

  // Updates the address without reloading, so each tab can be shared as a link.
  const open = (key) => window.history.replaceState(null, "", `?tab=${key}`);

  return (
    <>
      <section className="p-board" id="projects">
        <div className="container">
          <div className="p-toolbar">
            <div className="p-tabs" role="group" aria-label="Project stage" style={{ "--tab": position }}>
              {tabs.map(([key, label]) => (
                <button aria-pressed={key === tab} className="p-tab" key={key} type="button" onClick={() => open(key)}>
                  {label}
                  {lists[key] && <span>{lists[key].length}</span>}
                </button>
              ))}
            </div>
            {/* The completed tab has its own location filter further down. */}
            {!isCompleted && (
              <div className="p-chips" role="group" aria-label="Area">
                {areas.map(([key, label]) => (
                  <button aria-pressed={key === area} className="p-chip" key={key} type="button" onClick={() => setArea(key)}>
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div aria-live="polite">
            {!isCompleted && !list && (
              <p className="p-message">
                {loading ? "Loading projects…" : `We couldn't load the ${tab} projects. Please refresh the page or contact our team.`}
              </p>
            )}
            {list && visible.length === 0 && (
              <p className="p-message">
                No {tab} projects to show here. Try another area or <Link href="/contact">ask our team</Link>.
              </p>
            )}
          </div>

          <ul className="p-list" key={`${tab}-${area}`}>
            {visible.map((project, i) => {
              const key = areaOf(project);
              // The first card of each area keeps the old /projects#area links working.
              const id = visible.findIndex((p) => areaOf(p) === key) === i ? anchors[key] : undefined;
              return (
                <li className="p-card" id={id} key={project.id || project.title} style={{ "--i": i }}>
                  <div className={`visual-photo ${project.theme || "is-mambalam"}`}>
                    {project.image ? (
                      <img alt={`Sri Lingam Homes ${project.title}`} decoding="async" loading="lazy" src={project.image} />
                    ) : (
                      <span className="concept-label">Illustrative architectural visual</span>
                    )}
                  </div>
                  <div className="p-body">
                    <p className="p-area">{project.area}</p>
                    <h2>{project.title}</h2>
                    <p>{project.summary}</p>
                    {project.facts && <p className="p-facts">{project.facts}</p>}
                    <div className="p-foot">
                      <strong>{project.status}</strong>
                      {tab === "upcoming" ? (
                        <a className="btn btn-dark" href="#upcoming-enquiry">Get launch updates</a>
                      ) : (
                        <Link className="btn btn-dark" href="/contact">View details</Link>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {!isCompleted && <p className="p-note">{notes[tab]}</p>}
        </div>
      </section>

      {tab === "upcoming" && <UpcomingRegister />}
      {isCompleted && (
        <>
          <CompletedGallery />
          <CompletedLocations />
        </>
      )}
    </>
  );
}

export default function ProjectsSection({ ongoing, upcoming }) {
  const requested = useSearchParams().get("tab");
  const tab = tabs.some(([key]) => key === requested) ? requested : "featured";
  return <ProjectsBoard tab={tab} ongoing={ongoing} upcoming={upcoming} />;
}