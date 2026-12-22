// "use client";

// import { useState } from "react";

// const reviews = [
//   {
//     id: 1,
//     category: "homes",
//     tag: "2 & 3 BHK RESIDENCE · ASHOK NAGAR",
//     author: "Ramesh Sundaram",
//     location: "Ashok Nagar, Chennai",
//     quote:
//       "Clear documentation, sensible floor planning, and steady site progress gave our family confidence from booking to handover.",
//   },
//   {
//     id: 2,
//     category: "jv",
//     tag: "JOINT VENTURE PARTNER · WEST MAMBALAM",
//     author: "Meenakshi Natarajan",
//     location: "West Mambalam, Chennai",
//     quote:
//       "The initial site evaluation and proposal were straightforward, and the team communicated clearly at every stage of construction.",
//   },
//   {
//     id: 3,
//     category: "homes",
//     tag: "RESIDENTIAL APARTMENT · KODAMBAKKAM",
//     author: "Karthik Subramanian",
//     location: "Kodambakkam, Chennai",
//     quote:
//       "Practical room sizes, good natural ventilation, and dependable follow-through even after we moved in.",
//   },
//   {
//     id: 4,
//     category: "homes",
//     tag: "RESIDENTIAL APARTMENT · ADYAR",
//     author: "Divya Raghavan",
//     location: "Adyar, Chennai",
//     quote:
//       "Having a local Chennai team with decades of experience made coordinating loan formalities and final inspection smooth.",
//   },
//   {
//     id: 5,
//     category: "jv",
//     tag: "LANDOWNER · RAMAPURAM",
//     author: "Suresh Babu",
//     location: "Ramapuram, Chennai",
//     quote:
//       "From the first site visit to completion, their engineering team stayed approachable and focused on quality workmanship.",
//   },
//   {
//     id: 6,
//     category: "homes",
//     tag: "RESIDENTIAL HOME · WEST KK NAGAR",
//     author: "Anitha Krishnan",
//     location: "West KK Nagar, Chennai",
//     quote:
//       "A calm, transparent buying experience in a neighbourhood we already knew and loved.",
//   },
// ];

// const tabs = [
//   { key: "all", label: "ALL REVIEWS" },
//   { key: "homes", label: "2 & 3 BHK HOMES" },
//   { key: "jv", label: "JOINT VENTURE" },
// ];

// export default function ReviewsList() {
//   const [filter, setFilter] = useState("all");

//   const visibleReviews =
//     filter === "all" ? reviews : reviews.filter((item) => item.category === filter);

//   return (
//     <section className="section team-section">
//       <div className="container">
//         <div className="section-head">
//           <div>
//             <span className="eyebrow">CUSTOMER STORIES</span>
//             <h2>
//               WHAT RESIDENTS &amp; PARTNERS <span className="gold-underline">SAY.</span>
//             </h2>
//           </div>
//           <p>Sample homeowner and landowner feedback across key Chennai localities.</p>
//         </div>

//         <div aria-label="Filter reviews" className="filter-tabs" role="group">
//           {tabs.map((tab) => {
//             const active = filter === tab.key;
//             return (
//               <button
//                 key={tab.key}
//                 aria-pressed={active}
//                 className={active ? "active" : undefined}
//                 type="button"
//                 onClick={() => setFilter(tab.key)}
//               >
//                 {tab.label}
//               </button>
//             );
//           })}
//         </div>

//         <div className="team-grid">
//           {visibleReviews.map((item) => (
//             <article className="team-card" key={item.id}>
//               <div className="team-caption">
//                 <small>{item.tag}</small>
//                 <p style={{ fontSize: 14, lineHeight: 1.75, margin: "12px 0 14px", fontWeight: 500 }}>
//                   &ldquo;{item.quote}&rdquo;
//                 </p>
//                 <h3>{item.author}</h3>
//                 <p style={{ marginTop: 4 }}>{item.location}</p>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { useState } from "react";

const tabs = [
  { key: "all", label: "ALL REVIEWS" },
  { key: "homes", label: "2 & 3 BHK HOMES" },
  { key: "jv", label: "JOINT VENTURE" },
];

export default function ReviewsList({ reviews = [] }) {
  const [filter, setFilter] = useState("all");

  const visibleReviews =
    filter === "all"
      ? reviews
      : reviews.filter((item) => item.category === filter);

  return (
    <section className="section team-section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">CUSTOMER STORIES</span>
            <h2>
              WHAT RESIDENTS &amp; PARTNERS <span className="gold-underline">SAY.</span>
            </h2>
          </div>
          <p>Homeowner and landowner feedback across key Chennai localities.</p>
        </div>

        <div aria-label="Filter reviews" className="filter-tabs" role="group">
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                aria-pressed={active}
                className={active ? "active" : undefined}
                type="button"
                onClick={() => setFilter(tab.key)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {visibleReviews.length === 0 ? (
          <p>No reviews found for this filter yet.</p>
        ) : (
          <div className="team-grid">
            {visibleReviews.map((item) => (
              <article className="team-card" key={item._id || item.id}>
                <div className="team-caption">
                  <small>{item.tag}</small>
                  <p
                    style={{
                      fontSize: 14,
                      lineHeight: 1.75,
                      margin: "12px 0 14px",
                      fontWeight: 500,
                    }}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <h3>{item.author}</h3>
                  <p style={{ marginTop: 4 }}>{item.location}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}