import { Link } from "react-router-dom";

const projects = [
  {
    name: "AG Green Valley",
    location: "Devanahalli • Bengaluru",
    type: "Premium Plotted Development",
    status: "Featured Project",
    description:
      "A thoughtfully planned residential community concept designed around connectivity, open spaces and future growth.",
    route: "/projects/ag-green-valley",
    number: "01",
    imageClass: "green-valley",
    large: true,
  },
  {
    name: "AG Urban Heights",
    location: "North Bengaluru",
    type: "Residential Development",
    status: "Upcoming",
    description:
      "A contemporary residential concept focused on comfortable living, accessibility and modern urban infrastructure.",
    route: "/projects/ag-urban-heights",
    number: "02",
    imageClass: "urban-heights",
    large: false,
  },
  {
    name: "AG Lakeview Enclave",
    location: "Bengaluru Outskirts",
    type: "Premium Villa Community",
    status: "Concept Project",
    description:
      "An exclusive villa community concept combining private living, landscaped surroundings and a relaxed lifestyle.",
    route: "/projects/ag-lakeview-enclave",
    number: "03",
    imageClass: "lakeview",
    large: false,
  },
];

function Projects() {
  return (
    <main className="projects-page">

      {/* =====================================================
          PROJECTS HERO
          ===================================================== */}

      <section className="basic-page projects-hero">

        <div className="basic-page-content">

          <div className="section-label">
            <span>01</span>
            <span>OUR PROJECTS</span>
          </div>

          <h1>
            Places designed
            <br />
            <em>with purpose.</em>
          </h1>

          <p>
            Explore our portfolio of thoughtfully imagined residential
            developments, plotted communities and lifestyle destinations
            created for better living.
          </p>

        </div>

      </section>


      {/* =====================================================
          PROJECTS
          ===================================================== */}

      <section className="projects-preview">

        <div className="section-header">

          <div>

            <div className="section-label">
              <span>02</span>
              <span>DEVELOPMENTS</span>
            </div>

            <h2>
              Spaces built
              <br />
              for <em>what's next.</em>
            </h2>

          </div>

          <Link
            to="/contact"
            className="text-link"
          >
            Enquire About A Project
            <span>↗</span>
          </Link>

        </div>


        {/* PROJECT GRID */}

        <div className="project-grid">

          {projects.map((project) => (

            <Link
              to={project.route}
              className={`project-card ${
                project.large ? "project-large" : ""
              }`}
              key={project.name}
            >

              {/* PROJECT IMAGE */}

              <div
                className={`project-image ${project.imageClass}`}
              >

                <div className="project-number">
                  {project.number}
                </div>

              </div>


              {/* PROJECT INFORMATION */}

              <div className="project-info">

                <div>

                  <p>{project.status}</p>

                  <h3>{project.name}</h3>

                  <div className="project-meta">
                    {project.location}
                  </div>

                  <div className="project-description">
                    {project.description}
                  </div>

                  <div className="project-type">
                    {project.type}
                  </div>

                </div>

                <div className="project-arrow">
                  ↗
                </div>

              </div>

            </Link>

          ))}

        </div>

      </section>


      {/* =====================================================
          CTA
          ===================================================== */}

      <section className="home-cta">

        <div className="cta-content">

          <div className="eyebrow">
            HAVE A QUESTION?
          </div>

          <h2>
            Let's find the
            <br />
            right place.
          </h2>

          <p className="cta-description">
            Talk to our team to learn more about our developments,
            upcoming projects and investment opportunities.
          </p>

          <div className="hero-buttons">

            <Link
              to="/contact"
              className="btn btn-primary"
            >
              Get In Touch
              <span>↗</span>
            </Link>

            <a
              href="tel:8660673250"
              className="btn btn-outline"
            >
              Call 8660673250
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Projects;