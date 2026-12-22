const IMG = "https://www.srilingamhomes.com/img";

const team = [
  { initials: "VP", name: "V. Ponpandian", role: "Founder", photo: "Ponpandian" },
  { initials: "PV", name: "P. Vijay", role: "Director · Structural Engineer", photo: "vijays" },
  { initials: "CK", name: "C. Kesan", role: "Legal Advisor · Advocate, Madras High Court", photo: "Kesan" },
  { initials: "KM", name: "K. Mageshwari", role: "Accounts Manager", photo: "Mageshwari" },
  { initials: "PP", name: "P. Pradeep Kumar", role: "Site Supervisor", photo: "Pradeep" },
  { initials: "VN", name: "V. Nithyanandhan", role: "Structural Engineer", photo: "Nithyanandhan" },
];

export default function Team() {
  return (
    <section className="section team-section" id="leadership">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">THE PEOPLE BEHIND THE PROMISE</span>
            <h2>MEET THE <span className="gold-underline">SRI LINGAM TEAM.</span></h2>
          </div>
          <p>The six original team portraits and names have been retained from the company’s existing About Us page.</p>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <article className="team-card" key={member.name}>
              <div className="team-image">
                <span className="team-initials">{member.initials}</span>
                <img
                  alt={`Original Sri Lingam Homes team photograph of ${member.name}`}
                  loading="lazy"
                  src={`${IMG}/team/${member.photo}.jpg`}
                />
              </div>
              <div className="team-caption">
                <small>{member.role}</small>
                <h3>{member.name}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
