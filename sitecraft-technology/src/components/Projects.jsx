const projects = [
  {
    number: "01",
    category: "E-Commerce",
    title: "Modern E-Commerce Platform",
    description:
      "A scalable online shopping platform with modern UI and smooth user experience."
  },
  {
    number: "02",
    category: "SaaS",
    title: "Business Management Dashboard",
    description:
      "A powerful dashboard designed to help businesses manage their daily operations."
  },
  {
    number: "03",
    category: "Web Application",
    title: "Custom Web Application",
    description:
      "A full-stack web application built around unique business requirements."
  }
];

function Projects() {
  return (
    <section className="section projects" id="projects">

      <div className="container">

        <div className="section-heading projects-heading">

          <div>
            <span className="eyebrow">OUR WORK</span>

            <h2>
              Projects That
              <span> Make an Impact.</span>
            </h2>
          </div>

          <p>
            A few examples of the type of digital products we love
            building.
          </p>

        </div>

        <div className="projects-grid">

          {projects.map((project) => (
            <div className="project-card" key={project.number}>

              <div className="project-number">
                {project.number}
              </div>

              <div className="project-content">

                <span>{project.category}</span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <a href="#contact">
                  View Project →
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;