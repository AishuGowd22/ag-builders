import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  MapPin,
  Check,
  Building2,
  Trees,
  ShieldCheck,
  Route,
} from "lucide-react";

function GreenValley() {
  return (
    <main className="project-detail">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="project-detail-hero">

        <div className="project-hero-overlay"></div>

        <div className="project-detail-hero-content">

          <div className="section-label">
            AG BUILDERS & DEVELOPERS
          </div>

          <h1>
            AG
            <br />
            <em>Green Valley</em>
          </h1>

          <p className="project-hero-description">
            A thoughtfully planned plotted development concept
            designed for modern living and long-term value.
          </p>

          <div className="project-hero-location">
            <MapPin size={16} />
            Devanahalli, Bengaluru
          </div>

          <div className="project-hero-buttons">

            <a
              href="#overview"
              className="btn btn-primary"
            >
              Explore Project
              <ArrowUpRight size={17} />
            </a>

            <Link
              to="/enquire"
              className="btn btn-outline-light"
            >
              Enquire Now
              <ArrowUpRight size={17} />
            </Link>

          </div>

        </div>

        <div className="project-number">
          01
        </div>

      </section>


      {/* =====================================================
          PROJECT INFO BAR
      ===================================================== */}

      <section className="project-info-bar">

        <div>
          <span>LOCATION</span>
          <strong>Devanahalli</strong>
        </div>

        <div>
          <span>DEVELOPMENT</span>
          <strong>Plotted Community</strong>
        </div>

        <div>
          <span>STATUS</span>
          <strong>Featured Concept</strong>
        </div>

        <div>
          <span>DEVELOPER</span>
          <strong>AG Builders</strong>
        </div>

      </section>


      {/* =====================================================
          OVERVIEW
      ===================================================== */}

      <section
        className="section project-overview"
        id="overview"
      >

        <div className="project-overview-grid">

          <div>

            <div className="section-label">
              THE PROJECT
            </div>

            <h2>
              Designed for
              <br />
              <em>tomorrow.</em>
            </h2>

          </div>

          <div className="project-overview-text">

            <p>
              AG Green Valley is a premium plotted development
              concept created around the idea of balanced,
              connected and future-ready living.
            </p>

            <p>
              Located in the rapidly developing Devanahalli
              region of Bengaluru, the project concept combines
              planned infrastructure, landscaped surroundings
              and residential flexibility.
            </p>

            <p>
              Every aspect has been imagined to create a
              comfortable environment while keeping long-term
              connectivity and growth in focus.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          HIGHLIGHTS
      ===================================================== */}

      <section className="project-highlights">

        <div className="section">

          <div className="section-label">
            PROJECT HIGHLIGHTS
          </div>

          <h2>
            Everything in its
            <br />
            <em>right place.</em>
          </h2>


          <div className="highlight-grid">

            <div className="highlight-card">

              <div className="highlight-icon">
                <MapPin size={25} />
              </div>

              <span>01</span>

              <h3>
                Strategic Location
              </h3>

              <p>
                Positioned in the growing Devanahalli
                development corridor of North Bengaluru.
              </p>

            </div>


            <div className="highlight-card">

              <div className="highlight-icon">
                <Route size={25} />
              </div>

              <span>02</span>

              <h3>
                Strong Connectivity
              </h3>

              <p>
                Planned around convenient access to major
                roads, business zones and city infrastructure.
              </p>

            </div>


            <div className="highlight-card">

              <div className="highlight-icon">
                <Trees size={25} />
              </div>

              <span>03</span>

              <h3>
                Green Surroundings
              </h3>

              <p>
                Open spaces and landscaped areas form an
                important part of the community concept.
              </p>

            </div>


            <div className="highlight-card">

              <div className="highlight-icon">
                <ShieldCheck size={25} />
              </div>

              <span>04</span>

              <h3>
                Thoughtful Planning
              </h3>

              <p>
                A carefully considered layout concept focused
                on accessibility and comfortable living.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          AMENITIES
      ===================================================== */}

      <section className="section project-amenities">

        <div className="project-amenities-heading">

          <div className="section-label">
            LIFESTYLE
          </div>

          <h2>
            Created around
            <br />
            <em>better living.</em>
          </h2>

        </div>


        <div className="amenities-list">

          <div>
            <Check size={18} />
            Landscaped green spaces
          </div>

          <div>
            <Check size={18} />
            Well-planned internal roads
          </div>

          <div>
            <Check size={18} />
            Pedestrian-friendly spaces
          </div>

          <div>
            <Check size={18} />
            Community gathering areas
          </div>

          <div>
            <Check size={18} />
            Thoughtfully planned plots
          </div>

          <div>
            <Check size={18} />
            Secure community concept
          </div>

        </div>

      </section>


      {/* =====================================================
          CONNECTIVITY
      ===================================================== */}

      <section className="project-connectivity">

        <div className="section">

          <div className="connectivity-grid">

            <div>

              <div className="section-label">
                CONNECTIVITY
              </div>

              <h2>
                Connected to
                <br />
                <em>what matters.</em>
              </h2>

              <p>
                Devanahalli continues to evolve as one of
                Bengaluru's important growth corridors.
              </p>

            </div>


            <div className="connectivity-list">

              <div>
                <strong>01</strong>
                <span>
                  Kempegowda International Airport
                </span>
              </div>

              <div>
                <strong>02</strong>
                <span>
                  Bengaluru–Hyderabad Highway
                </span>
              </div>

              <div>
                <strong>03</strong>
                <span>
                  Devanahalli Business Corridor
                </span>
              </div>

              <div>
                <strong>04</strong>
                <span>
                  North Bengaluru Growth Zone
                </span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          INVESTMENT
      ===================================================== */}

      <section className="section investment-section">

        <div className="investment-grid">

          <div className="investment-number">
            01
          </div>

          <div>

            <div className="section-label">
              THE OPPORTUNITY
            </div>

            <h2>
              A location with
              <br />
              <em>room to grow.</em>
            </h2>

            <p>
              The Devanahalli region has emerged as an important
              part of North Bengaluru's expanding development
              landscape.
            </p>

            <p>
              AG Green Valley is presented as a portfolio
              demonstration project focused on showcasing how
              a premium real-estate development can communicate
              location, lifestyle and long-term potential.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          PROJECT CTA
      ===================================================== */}

      <section className="project-final-cta">

        <div>

          <div className="section-label">
            AG GREEN VALLEY
          </div>

          <h2>
            Your next
            <br />
            <em>possibility.</em>
          </h2>

          <p>
            Interested in learning more about this project concept?
            Connect with the AG Builders team.
          </p>

          <Link
            to="/enquire"
            className="btn btn-primary"
          >
            Enquire Now
            <ArrowUpRight size={17} />
          </Link>

        </div>

      </section>

    </main>
  );
}

export default GreenValley;