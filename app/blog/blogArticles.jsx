// "use client";

// import { useState } from "react";
// import Link from "next/link";

// const posts = [
//   {
//     id: "ashok-nagar-west-mambalam-guide",
//     category: "NEIGHBOURHOODS",
//     filter: "neighbourhoods",
//     date: "DECEMBER 2026",
//     readTime: "4 MIN READ",
//     theme: "is-mambalam",
//     image: "https://www.srilingamhomes.com/img/upcoming-project-west-mambalam.jpg",
//     title: "Why Ashok Nagar & West Mambalam Remain Top Choices for Family Homes",
//     excerpt:
//       "Established schools, metro connectivity, quiet residential streets, and strong long-term value make central-south Chennai ideal for 2 & 3 BHK living.",
//     featured: true,
//     content: [
//       "For families looking to settle in Chennai, established neighbourhoods like Ashok Nagar and West Mambalam continue to stand out for everyday convenience and enduring property value.",
//       "With easy access to arterial roads, suburban rail and metro corridors, reputed schools, and healthcare facilities, residents spend less time commuting and more time at home.",
//       "At Sri Lingam Homes, our ongoing residential developments in both localities focus on practical floor plans, covered car parking, automatic lifts, and durable structural quality backed by 25+ years of local execution.",
//     ],
//   },
//   {
//     id: "joint-venture-landowner-checklist",
//     category: "JOINT VENTURE",
//     filter: "jv",
//     date: "NOVEMBER 2026",
//     readTime: "5 MIN READ",
//     theme: "is-ashok",
//     image: "https://www.srilingamhomes.com/img/upcoming-project-ashok-nagar.jpg",
//     title: "Joint Venture Development in Chennai: A Landowner’s Step-by-Step Checklist",
//     excerpt:
//       "Own a residential plot in Chennai? Understand how site evaluation, approvals, sharing ratios, and builder track record shape a successful joint venture.",
//     featured: false,
//     content: [
//       "Entering a joint venture allows landowners to unlock the full residential potential of their plot without taking on the day-to-day burden of approvals, financing, and site execution.",
//       "Before finalizing a partnership, verify your title documentation, FSI eligibility, street width rules, and the builder’s completed projects across similar Chennai localities.",
//       "Sri Lingam Homes offers landowners a free site visit and preliminary quotation so you can evaluate feasibility transparently before committing.",
//     ],
//   },
//   {
//     id: "what-to-check-before-buying-2-3-bhk",
//     category: "HOME BUYING",
//     filter: "buying",
//     date: "OCTOBER 2026",
//     readTime: "4 MIN READ",
//     theme: "is-blue",
//     image: "https://www.srilingamhomes.com/img/hom-completed/2.jpg",
//     title: "7 Essential Checks Before Booking a 2 or 3 BHK Apartment in Chennai",
//     excerpt:
//       "From UDS (Undivided Share of Land) and CMDA/RERA approvals to natural ventilation and parking dimensions—what matters beyond the brochure.",
//     featured: false,
//     content: [
//       "Choosing an apartment is both an emotional milestone and a multi-decade financial decision. Looking past surface finishes helps ensure lasting comfort.",
//       "Always review the Undivided Share of Land (UDS), statutory approvals, structural specifications, rainwater harvesting provisions, and covered parking turning radius.",
//       "Visiting a builder’s previously handed-over apartments in areas like Kodambakkam, Adyar, or Ashok Nagar is one of the best ways to judge real-world build quality.",
//     ],
//   },
//   {
//     id: "turnkey-residential-construction-costs",
//     category: "CONSTRUCTION",
//     filter: "construction",
//     date: "SEPTEMBER 2026",
//     readTime: "5 MIN READ",
//     theme: "is-copper",
//     image: "https://www.srilingamhomes.com/img/hom-completed/3.jpg",
//     title: "Planning Independent Home Construction: Managing Quality & Timelines",
//     excerpt:
//       "How transparent per-sq.-ft. specifications, stage-wise milestones, and an experienced technical team prevent budget surprises.",
//     featured: false,
//     content: [
//       "Building an independent house requires tight coordination between architectural drawings, structural engineering, material procurement, and on-site supervision.",
//       "Defining steel, cement, plumbing, electrical, and flooring brands upfront keeps quotations comparable and prevents mid-project cost escalations.",
//       "With over 80 completed projects since 1999, our technical team guides homeowners from initial planning through final handover.",
//     ],
//   },
//   {
//     id: "home-loan-preparation-guide",
//     category: "HOME BUYING",
//     filter: "buying",
//     date: "AUGUST 2026",
//     readTime: "3 MIN READ",
//     theme: "is-completed",
//     image: "https://www.srilingamhomes.com/img/hom-completed/1.jpg",
//     title: "Preparing Your Home Loan Documents for Faster Bank Sanction",
//     excerpt:
//       "A concise guide to income proofs, legal scrutiny reports, and coordinating with leading housing finance lenders in Tamil Nadu.",
//     featured: false,
//     content: [
//       "Getting a home loan pre-approved before finalizing your apartment gives you clarity on your exact budget and speeds up registration.",
//       "Keep recent salary slips or ITR filings, bank statements, and KYC documents ready alongside the builder’s approved plan and parent title deeds.",
//       "Projects with clear documentation are readily supported across leading banks and housing finance institutions.",
//     ],
//   },
//   {
//     id: "maximizing-ventilation-compact-urban-plots",
//     category: "CONSTRUCTION",
//     filter: "construction",
//     date: "JULY 2026",
//     readTime: "4 MIN READ",
//     theme: "is-ashok",
//     image: "https://www.srilingamhomes.com/img/hom-completed/4.jpg",
//     title: "Designing Breezy, Daylight-Filled Homes on Urban Chennai Plots",
//     excerpt:
//       "Smart orientation, setback planning, and cross-ventilation strategies tailored for Chennai’s coastal climate.",
//     featured: false,
//     content: [
//       "In dense urban neighbourhoods, thoughtful window placement and setback utilization make a dramatic difference to indoor comfort and energy bills.",
//       "Aligning living and bedroom openings to capture prevailing sea breezes while shading harsh west-facing walls keeps interiors naturally cooler.",
//       "Every Sri Lingam Homes layout prioritizes usable room proportions, natural light, and practical utility spaces.",
//     ],
//   },
// ];

// const categories = [
//   { key: "all", label: "ALL ARTICLES" },
//   { key: "buying", label: "HOME BUYING" },
//   { key: "neighbourhoods", label: "NEIGHBOURHOODS" },
//   { key: "jv", label: "JOINT VENTURE" },
//   { key: "construction", label: "CONSTRUCTION" },
// ];

// const Arrow = () => (
//   <svg aria-hidden="true" viewBox="0 0 24 24">
//     <path d="M4 12h15m-6-6 6 6-6 6" />
//   </svg>
// );

// export default function BlogArticles() {
//   const [activeFilter, setActiveFilter] = useState("all");
//   const [selectedPost, setSelectedPost] = useState(null);

//   const featuredPost = posts.find((p) => p.featured);
//   const gridPosts = posts.filter((p) =>
//     activeFilter === "all" ? !p.featured : p.filter === activeFilter
//   );

//   return (
//     <section className="section">
//       <div className="container">
//         <div className="section-head">
//           <div>
//             <span className="eyebrow">LATEST ARTICLES</span>
//             <h2>
//               PRACTICAL ADVICE FOR <span className="gold-underline">HOMEOWNERS &amp; LANDOWNERS.</span>
//             </h2>
//           </div>
//           <p>
//             Insights drawn from 25+ years of building homes and partnerships across Chennai.
//           </p>
//         </div>

//         {/* Featured Lead Story */}
//         {activeFilter === "all" && featuredPost && (
//           <div
//             className="intro-grid"
//             style={{
//               background: "#f4f5f6",
//               border: "1px solid #e3e5e8",
//               borderRadius: 3,
//               padding: 28,
//               marginBottom: 42,
//             }}
//           >
//             <div className="visual-photo is-mambalam" style={{ minHeight: 330, borderRadius: 3 }}>
//               <img
//                 alt={featuredPost.title}
//                 decoding="async"
//                 loading="lazy"
//                 src={featuredPost.image}
//               />
//               <span className="tile-status">FEATURED GUIDE</span>
//             </div>

//             <div className="intro-copy">
//               <span className="eyebrow">
//                 {featuredPost.category} · {featuredPost.date} · {featuredPost.readTime}
//               </span>
//               <h3 style={{ fontSize: "clamp(1.5rem, 2.4vw, 2.15rem)", margin: "12px 0 14px" }}>
//                 {featuredPost.title}
//               </h3>
//               <p>{featuredPost.excerpt}</p>
//               <button
//                 className="btn btn-dark"
//                 type="button"
//                 onClick={() => setSelectedPost(featuredPost)}
//               >
//                 READ FULL ARTICLE <Arrow />
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Category Filter Tabs */}
//         <div aria-label="Filter articles" className="filter-tabs" role="group">
//           {categories.map((cat) => {
//             const isActive = activeFilter === cat.key;
//             return (
//               <button
//                 key={cat.key}
//                 aria-pressed={isActive}
//                 className={isActive ? "active" : undefined}
//                 type="button"
//                 onClick={() => setActiveFilter(cat.key)}
//               >
//                 {cat.label}
//               </button>
//             );
//           })}
//         </div>

//         {/* Articles Grid */}
//         <div className="project-overview-grid">
//           {gridPosts.map((post) => (
//             <article className="spotlight-card" key={post.id}>
//               <div className={`visual-photo ${post.theme}`}>
//                 <img alt={post.title} decoding="async" loading="lazy" src={post.image} />
//                 <span className="tile-status">{post.category}</span>
//               </div>
//               <div className="spotlight-body">
//                 <small>
//                   {post.date} · {post.readTime}
//                 </small>
//                 <h3 style={{ fontSize: 21 }}>{post.title}</h3>
//                 <p>{post.excerpt}</p>
//                 <div className="spotlight-bottom">
//                   <span>Sri Lingam Homes</span>
//                   <button
//                     className="text-link"
//                     style={{ background: "none", borderTop: 0, borderLeft: 0, borderRight: 0 }}
//                     type="button"
//                     onClick={() => setSelectedPost(post)}
//                   >
//                     READ MORE ↗
//                   </button>
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>

//         {/* Inline Article Reader Drawer / Panel */}
//         {selectedPost && (
//           <div
//             aria-label={selectedPost.title}
//             aria-modal="true"
//             role="dialog"
//             style={{
//               position: "fixed",
//               inset: 0,
//               zIndex: 200,
//               background: "rgba(10, 13, 16, .75)",
//               display: "grid",
//               placeItems: "center",
//               padding: 16,
//             }}
//             onClick={(e) => e.target === e.currentTarget && setSelectedPost(null)}
//           >
//             <div
//               style={{
//                 background: "#fff",
//                 maxWidth: 680,
//                 width: "100%",
//                 maxHeight: "88vh",
//                 overflowY: "auto",
//                 borderRadius: 4,
//                 boxShadow: "0 30px 90px rgba(0,0,0,.35)",
//               }}
//             >
//               <div className="modal-head">
//                 <div>
//                   <span style={{ fontSize: 10, letterSpacing: ".12em", color: "#ff9898", fontWeight: 800 }}>
//                     {selectedPost.category} · {selectedPost.date} · {selectedPost.readTime}
//                   </span>
//                   <h2 style={{ fontSize: 24, marginTop: 6 }}>{selectedPost.title}</h2>
//                 </div>
//                 <button
//                   aria-label="Close article"
//                   className="modal-close"
//                   type="button"
//                   onClick={() => setSelectedPost(null)}
//                 >
//                   ×
//                 </button>
//               </div>
//               <div style={{ padding: 26 }}>
//                 {selectedPost.content.map((para, idx) => (
//                   <p key={idx} style={{ color: "#3d4750", lineHeight: 1.85 }}>
//                     {para}
//                   </p>
//                 ))}
//                 <div
//                   style={{
//                     marginTop: 24,
//                     paddingTop: 18,
//                     borderTop: "1px solid #e5e7e9",
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     flexWrap: "wrap",
//                     gap: 12,
//                   }}
//                 >
//                   <Link className="btn btn-dark" href="/contact">
//                     SPEAK TO OUR TEAM <Arrow />
//                   </Link>
//                   <button
//                     className="btn btn-outline-dark"
//                     type="button"
//                     onClick={() => setSelectedPost(null)}
//                   >
//                     CLOSE ARTICLE
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
"use client";

import { useState } from "react";
import Link from "next/link";

const categories = [
  { key: "all", label: "ALL ARTICLES" },
  { key: "buying", label: "HOME BUYING" },
  { key: "neighbourhoods", label: "NEIGHBOURHOODS" },
  { key: "jv", label: "JOINT VENTURE" },
  { key: "construction", label: "CONSTRUCTION" },
];

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="M4 12h15m-6-6 6 6-6 6" />
  </svg>
);

export default function BlogArticles({ posts = [] }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedPost, setSelectedPost] = useState(null);

  const featuredPost = posts.find((p) => p.featured) || posts[0];
  const gridPosts = posts.filter((p) =>
    activeFilter === "all" ? p.id !== featuredPost?.id : p.filter === activeFilter
  );

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">LATEST ARTICLES</span>
            <h2>
              PRACTICAL ADVICE FOR <span className="gold-underline">HOMEOWNERS &amp; LANDOWNERS.</span>
            </h2>
          </div>
          <p>
            Insights drawn from 25+ years of building homes and partnerships across Chennai.
          </p>
        </div>

        {/* Featured Lead Story */}
        {activeFilter === "all" && featuredPost && (
          <div
            className="intro-grid"
            style={{
              background: "#f4f5f6",
              border: "1px solid #e3e5e8",
              borderRadius: 3,
              padding: 28,
              marginBottom: 42,
            }}
          >
            <div className="visual-photo is-mambalam" style={{ minHeight: 330, borderRadius: 3 }}>
              <img
                alt={featuredPost.title}
                decoding="async"
                loading="lazy"
                src={featuredPost.image}
              />
              <span className="tile-status">FEATURED GUIDE</span>
            </div>

            <div className="intro-copy">
              <span className="eyebrow">
                {featuredPost.category} · {featuredPost.date} · {featuredPost.readTime}
              </span>
              <h3 style={{ fontSize: "clamp(1.5rem, 2.4vw, 2.15rem)", margin: "12px 0 14px" }}>
                {featuredPost.title}
              </h3>
              <p>{featuredPost.excerpt}</p>
              <button
                className="btn btn-dark"
                type="button"
                onClick={() => setSelectedPost(featuredPost)}
              >
                READ FULL ARTICLE <Arrow />
              </button>
            </div>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div aria-label="Filter articles" className="filter-tabs" role="group">
          {categories.map((cat) => {
            const isActive = activeFilter === cat.key;
            return (
              <button
                key={cat.key}
                aria-pressed={isActive}
                className={isActive ? "active" : undefined}
                type="button"
                onClick={() => setActiveFilter(cat.key)}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="project-overview-grid">
          {gridPosts.map((post) => (
            <article className="spotlight-card" key={post.id}>
              <div className={`visual-photo ${post.theme || "is-ashok"}`}>
                <img alt={post.title} decoding="async" loading="lazy" src={post.image} />
                <span className="tile-status">{post.category}</span>
              </div>
              <div className="spotlight-body">
                <small>
                  {post.date} · {post.readTime}
                </small>
                <h3 style={{ fontSize: 21 }}>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="spotlight-bottom">
                  <span>Sri Lingam Homes</span>
                  <button
                    className="text-link"
                    style={{ background: "none", borderTop: 0, borderLeft: 0, borderRight: 0 }}
                    type="button"
                    onClick={() => setSelectedPost(post)}
                  >
                    READ MORE ↗
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Inline Article Reader Drawer / Panel */}
        {selectedPost && (
          <div
            aria-label={selectedPost.title}
            aria-modal="true"
            role="dialog"
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 200,
              background: "rgba(10, 13, 16, .75)",
              display: "grid",
              placeItems: "center",
              padding: 16,
            }}
            onClick={(e) => e.target === e.currentTarget && setSelectedPost(null)}
          >
            <div
              style={{
                background: "#fff",
                maxWidth: 680,
                width: "100%",
                maxHeight: "88vh",
                overflowY: "auto",
                borderRadius: 4,
                boxShadow: "0 30px 90px rgba(0,0,0,.35)",
              }}
            >
              <div className="modal-head">
                <div>
                  <span style={{ fontSize: 10, letterSpacing: ".12em", color: "#ff9898", fontWeight: 800 }}>
                    {selectedPost.category} · {selectedPost.date} · {selectedPost.readTime}
                  </span>
                  <h2 style={{ fontSize: 24, marginTop: 6 }}>{selectedPost.title}</h2>
                </div>
                <button
                  aria-label="Close article"
                  className="modal-close"
                  type="button"
                  onClick={() => setSelectedPost(null)}
                >
                  ×
                </button>
              </div>
              <div style={{ padding: 26 }}>
                {(selectedPost.content || []).map((para, idx) => (
                  <p key={idx} style={{ color: "#3d4750", lineHeight: 1.85 }}>
                    {para}
                  </p>
                ))}
                <div
                  style={{
                    marginTop: 24,
                    paddingTop: 18,
                    borderTop: "1px solid #e5e7e9",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 12,
                  }}
                >
                  <Link className="btn btn-dark" href="/contact">
                    SPEAK TO OUR TEAM <Arrow />
                  </Link>
                  <button
                    className="btn btn-outline-dark"
                    type="button"
                    onClick={() => setSelectedPost(null)}
                  >
                    CLOSE ARTICLE
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}