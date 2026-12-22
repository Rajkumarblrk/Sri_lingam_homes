"use client";

import { useState } from "react";

const locations = [
  { num: "01", title: "Residential Villa at Navlur", area: "other" },
  { num: "02", title: "Ashok Nagar, Chennai", area: "ashok" },
  { num: "03", title: "Chennai", area: "other" },
  { num: "04", title: "Ashok Nagar, Chennai", area: "ashok" },
  { num: "05", title: "Chennai", area: "other" },
  { num: "06", title: "10th St, Ashok Nagar", area: "ashok" },
  { num: "07", title: "40th St, Ashok Nagar", area: "ashok" },
  { num: "08", title: "Chennai", area: "other" },
  { num: "09", title: "Chennai", area: "other" },
  { num: "10", title: "37th St, Ashok Nagar", area: "ashok" },
  { num: "11", title: "Chennai", area: "other" },
  { num: "12", title: "Kodambakkam, Chennai", area: "other" },
  { num: "13", title: "Chennai", area: "other" },
  { num: "14", title: "Adyar, Chennai", area: "other" },
  { num: "15", title: "19th Street, Ashok Nagar", area: "ashok" },
  { num: "16", title: "Ramapuram, Chennai", area: "other" },
  { num: "17", title: "Chennai", area: "other" },
  { num: "18", title: "West KK Nagar, Chennai", area: "other" },
];

const filters = [
  { key: "all", label: "ALL LOCATIONS" },
  { key: "ashok", label: "ASHOK NAGAR" },
  { key: "other", label: "OTHER LOCALITIES" },
];

export default function CompletedLocations() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleLocations =
    activeFilter === "all"
      ? locations
      : locations.filter((item) => item.area === activeFilter);

  return (
    <section className="section" style={{ background: "#e8e0d4" }}>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">COMPLETE LOCATION DIRECTORY</span>
            <h2>
              CHENNAI PROJECT <span className="gold-underline">LOCATIONS.</span>
            </h2>
          </div>
          <p>
            The following 18 location entries are retained from the original completed-projects
            page, including the general “Chennai” listings.
          </p>
        </div>

        <div aria-label="Filter locations" className="filter-tabs" role="group">
          {filters.map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                aria-pressed={isActive}
                className={isActive ? "active" : undefined}
                type="button"
                onClick={() => setActiveFilter(tab.key)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="locations-grid">
          {visibleLocations.map((loc) => (
            <div className="location-card filter-item" key={loc.num}>
              <span>{loc.num}</span>
              <div>
                <strong>{loc.title}</strong>
                <small>Completed project listing</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}