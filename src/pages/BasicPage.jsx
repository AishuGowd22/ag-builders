import { Link } from "react-router-dom";

function BasicPage({ title, subtitle }) {
  return (
    <main>

      <section className="basic-page">

        <div className="basic-page-content">

          <div className="section-label">
            AG BUILDERS & DEVELOPERS
          </div>

          <h1>
            {title}
          </h1>

          <p>
            {subtitle}
          </p>

          <Link
            to="/"
            className="btn btn-primary"
          >
            Back To Home
            <span>↗</span>
          </Link>

        </div>

      </section>

    </main>
  );
}

export default BasicPage;