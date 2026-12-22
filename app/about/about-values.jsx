const values = [
  ["Quality Construction", "Thoughtful planning backed by construction knowledge and attention to detail."],
  ["Built on Trust", "The relationships earned through completed homes matter as much as the buildings."],
  ["Local Expertise", "Deep familiarity with Chennai's neighbourhoods and residential requirements."],
];

export default function AboutValues() {
  return (
    <div className="container about-values">
      {values.map(([title, text], i) => (
        <div className="value-card" key={title}>
          <span className="num">OUR FOUNDATION / 0{i + 1}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}
