const completedProjects = [
  { id: 1, name: "Ramapuram", theme: "is-completed" },
  { id: 2, name: "Ashok Nagar", theme: "is-blue" },
  { id: 3, name: "Kodambakkam", theme: "is-copper" },
  { id: 4, name: "Adyar", theme: "is-ashok" },
  { id: 5, name: "Chennai · Project 05", theme: "is-completed" },
  { id: 6, name: "Chennai · Project 06", theme: "is-blue" },
  { id: 7, name: "Chennai · Project 07", theme: "is-copper" },
  { id: 8, name: "Ashok Nagar", theme: "is-ashok" },
  { id: 9, name: "Chennai · Project 09", theme: "is-completed" },
];

export default function CompletedGallery() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">SELECTED COMPLETED DEVELOPMENTS</span>
            <h2>
              OUR WORK SPEAKS <span className="gold-underline">FOR ITSELF.</span>
            </h2>
          </div>
          <p>
            Below are images used in the existing Sri Lingam Homes completed-project showcase.
          </p>
        </div>

        <div className="completed-gallery">
          {completedProjects.map((project) => {
            const src = `https://www.srilingamhomes.com/img/hom-completed/${project.id}.jpg`;
            return (
              <a
                className="portfolio-item"
                href={src}
                key={project.id}
                rel="noopener"
                target="_blank"
              >
                <div className={`visual-photo ${project.theme}`}>
                  <img
                    alt={`Sri Lingam Homes completed project in ${project.name}`}
                    decoding="async"
                    loading="lazy"
                    src={src}
                  />
                </div>
                <div className="portfolio-caption">
                  <small>Completed development</small>
                  <strong>{project.name}</strong>
                  <em>Chennai, Tamil Nadu</em>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}