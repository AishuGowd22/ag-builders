import { ArrowUpRight, MapPin, Building2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home">

      {/* ================= HERO ================= */}
      <section className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <p className="eyebrow">
            AG BUILDERS & DEVELOPERS PRIVATE LIMITED
          </p>

          <h1>
            Building Spaces.
            <br />
            <em>Creating Futures.</em>
          </h1>

          <p className="hero-description">
            Thoughtfully planned real estate developments designed
            around modern living, connectivity and long-term value.
          </p>

          <div className="hero-buttons">

            <Link to="/projects" className="btn btn-primary">
              Explore Projects
              <ArrowUpRight size={18} />
            </Link>

            <Link to="/enquire" className="btn btn-outline">
              Enquire Now
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </div>

        <div className="hero-location">
          <MapPin size={16} />
          <span>Bengaluru, Karnataka</span>
        </div>

      </section>


      {/* ================= INTRO ================= */}
      <section className="intro-section">

        <div className="section-label">
          <span>01</span>
          <span>ABOUT AG</span>
        </div>

        <div className="intro-content">

          <h2>
            Spaces designed
            <br />
            <em>for what comes next.</em>
          </h2>

          <div className="intro-text">

            <p>
              AG Builders & Developers Private Limited is a
              conceptual real estate development company focused
              on creating thoughtfully planned residential and
              investment destinations.
            </p>

            <Link to="/about" className="text-link">
              Discover AG
              <ArrowUpRight size={17} />
            </Link>

          </div>

        </div>

      </section>


      {/* ================= PROJECTS ================= */}
      <section className="projects-preview">

        <div className="section-header">

          <div>
            <div className="section-label">
              <span>02</span>
              <span>SELECTED PROJECTS</span>
            </div>

            <h2>
              Developments with
              <br />
              <em>purpose.</em>
            </h2>
          </div>

          <Link to="/projects" className="text-link">
            View All Projects
            <ArrowUpRight size={17} />
          </Link>

        </div>


        <div className="project-grid">

          <Link
            to="/projects/ag-green-valley"
            className="project-card project-large"
          >

            <div className="project-image green-valley">
              <div className="project-number">01</div>
            </div>

            <div className="project-info">

              <div>
                <p>RESIDENTIAL DEVELOPMENT</p>
                <h3>AG Green Valley</h3>
              </div>

              <ArrowUpRight size={22} />

            </div>

          </Link>


          <Link
            to="/projects/ag-urban-heights"
            className="project-card"
          >

            <div className="project-image urban-heights">
              <div className="project-number">02</div>
            </div>

            <div className="project-info">

              <div>
                <p>URBAN RESIDENCES</p>
                <h3>AG Urban Heights</h3>
              </div>

              <ArrowUpRight size={22} />

            </div>

          </Link>


          <Link
            to="/projects/ag-lakeview-enclave"
            className="project-card"
          >

            <div className="project-image lakeview">
              <div className="project-number">03</div>
            </div>

            <div className="project-info">

              <div>
                <p>VILLA COMMUNITY</p>
                <h3>AG Lakeview Enclave</h3>
              </div>

              <ArrowUpRight size={22} />

            </div>

          </Link>

        </div>

      </section>


      {/* ================= WHY AG ================= */}
      <section className="why-section">

        <div className="section-label">
          <span>03</span>
          <span>WHY AG</span>
        </div>

        <div className="why-grid">

          <div>
            <h2>
              More than
              <br />
              <em>just property.</em>
            </h2>
          </div>

          <div className="why-cards">

            <div className="why-card">
              <Building2 size={28} />

              <div>
                <h3>Thoughtful Planning</h3>
                <p>
                  Every development begins with careful planning,
                  practical layouts and a focus on long-term usability.
                </p>
              </div>
            </div>


            <div className="why-card">
              <MapPin size={28} />

              <div>
                <h3>Strategic Locations</h3>
                <p>
                  We focus on locations with strong connectivity,
                  infrastructure and future development potential.
                </p>
              </div>
            </div>


            <div className="why-card">
              <Sparkles size={28} />

              <div>
                <h3>Quality Driven</h3>
                <p>
                  Our approach combines contemporary design,
                  responsible development and attention to detail.
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}
      <section className="home-cta">

        <p className="eyebrow">
          YOUR NEXT OPPORTUNITY
        </p>

        <h2>
          Let's build something
          <br />
          <em>worth remembering.</em>
        </h2>

        <Link to="/enquire" className="btn btn-primary">
          Start a Conversation
          <ArrowUpRight size={18} />
        </Link>

      </section>

    </main>
  );
}

export default Home;