import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-main">

        {/* =================================================
            BRAND
            ================================================= */}

        <div className="footer-brand">

          <Link to="/" className="footer-logo">

            <div className="footer-logo-box">
              AG
            </div>

            <div className="footer-logo-text">
              <strong>AG BUILDERS</strong>
              <span>&amp; DEVELOPERS</span>
            </div>

          </Link>

          <p>
            Building thoughtfully designed spaces that bring
            together architecture, connectivity and modern living.
          </p>

          <div className="footer-socials">

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

          </div>

        </div>

        {/* =================================================
            EXPLORE
            ================================================= */}

        <div className="footer-column">

          <h4>Explore</h4>

          <Link to="/about">
            About Us
          </Link>

          <Link to="/projects">
            Projects
          </Link>

          <Link to="/why-ag">
            Why AG
          </Link>

          <Link to="/gallery">
            Gallery
          </Link>

        </div>

        {/* =================================================
            COMPANY
            ================================================= */}

        <div className="footer-column">

          <h4>Company</h4>

          <Link to="/careers">
            Careers
          </Link>

          <Link to="/contact">
            Contact
          </Link>

          <Link to="/enquire">
            Enquire
          </Link>

        </div>

        {/* =================================================
            CONTACT
            ================================================= */}

        <div className="footer-contact">

          <h4>Get In Touch</h4>

          <p>
            Bengaluru, Karnataka
            <br />
            India
          </p>

          <a href="tel:+918660673250">
            +91 86606 73250
          </a>

          <a href="mailto:hello@agbuilders.example">
            hello@agbuilders.example
          </a>

          <Link
            to="/contact"
            className="footer-contact-button"
          >
            Contact Us ↗
          </Link>

        </div>

      </div>

      {/* =================================================
          FOOTER BOTTOM
          ================================================= */}

      <div className="footer-bottom">

        <span>
          © 2026 AG Builders &amp; Developers
        </span>

        <span>
          Portfolio Demonstration
        </span>

        <div className="footer-legal">

          <a href="#privacy">
            Privacy
          </a>

          <a href="#terms">
            Terms
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;