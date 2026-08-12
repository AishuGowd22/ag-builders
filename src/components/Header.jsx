import { useState } from "react";
import { Link } from "react-router-dom";

function Header() {
  const [showEnquiry, setShowEnquiry] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    interest: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();

    const message = `Hello AG Builders & Developers,

My name is ${form.name}.
Phone: ${form.phone}
I'm interested in: ${form.interest}

I would like to know more about your projects.`;

    const whatsappURL = `https://wa.me/918660673250?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <>
      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="site-header">

        {/* LOGO */}

        <Link to="/" className="header-logo">

          <div className="logo-box">
            AG
          </div>

          <div className="logo-text">
            <strong>AG BUILDERS</strong>
            <span>& DEVELOPERS</span>
          </div>

        </Link>


        {/* NAVIGATION */}

        <nav className="site-nav">

          <Link to="/">Home</Link>

          <Link to="/about">About</Link>

          <Link to="/projects">Projects</Link>

          <Link to="/why-ag">Why AG</Link>

          <Link to="/gallery">Gallery</Link>

          <Link to="/contact">Contact</Link>

        </nav>


        {/* =================================================
            ENQUIRE NOW
        ================================================= */}

        <button
          type="button"
          className="header-enquire"
          onClick={() => setShowEnquiry(true)}
        >
          ENQUIRE NOW
          <span>↗</span>
        </button>


        {/* MOBILE MENU */}

        <button
          type="button"
          className="menu-button"
        >
          ☰
        </button>

      </header>


      {/* =====================================================
          ENQUIRY POPUP
      ===================================================== */}

      {showEnquiry && (

        <div
          className="enquiry-overlay"
          onClick={() => setShowEnquiry(false)}
        >

          <div
            className="enquiry-popup"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE BUTTON */}

            <button
              type="button"
              className="enquiry-close"
              onClick={() => setShowEnquiry(false)}
              aria-label="Close enquiry"
            >
              ×
            </button>


            {/* LABEL */}

            <div className="enquiry-label">
              AG BUILDERS & DEVELOPERS
            </div>


            {/* TITLE */}

            <h2>
              Let's start a
              <br />
              <em>conversation.</em>
            </h2>


            {/* DESCRIPTION */}

            <p className="enquiry-description">
              Tell us a little about what you're looking for.
              We'll continue the conversation with you directly
              on WhatsApp.
            </p>


            {/* =================================================
                FORM
            ================================================= */}

            <form
              className="enquiry-form"
              onSubmit={handleWhatsApp}
            >

              {/* NAME */}

              <div className="enquiry-field">

                <label htmlFor="enquiry-name">
                  Your Name
                </label>

                <input
                  id="enquiry-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* PHONE */}

              <div className="enquiry-field">

                <label htmlFor="enquiry-phone">
                  Phone Number
                </label>

                <input
                  id="enquiry-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* INTEREST */}

              <div className="enquiry-field">

                <label htmlFor="enquiry-interest">
                  Interested In
                </label>

                <select
                  id="enquiry-interest"
                  name="interest"
                  value={form.interest}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select an option
                  </option>

                  <option value="AG Green Valley">
                    AG Green Valley
                  </option>

                  <option value="AG Urban Heights">
                    AG Urban Heights
                  </option>

                  <option value="AG Lakeview Enclave">
                    AG Lakeview Enclave
                  </option>

                  <option value="Other Property">
                    Other Property
                  </option>

                </select>

              </div>


              {/* WHATSAPP BUTTON */}

              <button
                type="submit"
                className="enquiry-whatsapp"
              >
                CONTINUE ON WHATSAPP
                <span>↗</span>
              </button>

            </form>


            {/* CONTACT NUMBER */}

            <div className="enquiry-contact">

              <span>
                WHATSAPP
              </span>

              <a href="tel:+918660673250">
                +91 86606 73250
              </a>

            </div>

          </div>

        </div>

      )}

    </>
  );
}

export default Header;