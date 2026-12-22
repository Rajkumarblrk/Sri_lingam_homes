const milestones = [
  ["1999", "The Journey Begins", "Sri Lingam Homes was established with a focus on quality construction."],
  ["80+", "Projects Completed", "Residential and construction projects delivered across Chennai."],
  ["1,000+", "Happy Customers", "A long-standing relationship with homebuyers and families."],
];

export default function Milestones() {
  return (
    <section className="section feature-dark">
      <div className="container">
        <div className="section-head dark">
          <div>
            <span className="eyebrow">COMPANY MILESTONES</span>
            <h2>THE NUMBERS BEHIND <span className="text-gold">OUR STORY.</span></h2>
          </div>
        </div>
        <div className="timeline">
          {milestones.map(([value, title, text]) => (
            <div className="milestone" key={title}>
              <strong>{value}</strong>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
