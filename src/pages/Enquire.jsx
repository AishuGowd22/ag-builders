import { useState } from "react";
import { Link } from "react-router-dom";

function Enquire() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "General Enquiry",
    project: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `Hello AG Builders & Developers,

I would like to make an enquiry.

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Interest: ${form.interest}
Project: ${form.project || "Not specified"}

Message:
${
  form.message ||
  "I would like to know more about your projects."
}

Thank you.`;

    const whatsappURL = `https://wa.me/918660673250?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="enquire-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="enquire-hero">
        <div className="enquire-hero-inner">

          <div className="section-label">
            <span>01</span>
            <span>ENQUIRE</span>
          </div>

          <h1>
            Let's talk about
            <br />
            <em>your next place.</em>
          </h1>

          <p>
            Tell us a little about what you're looking for.
            Our team will connect with you through WhatsApp
            to help you explore the right opportunity.
          </p>

        </div>
      </section>


      {/* =====================================================
          ENQUIRY FORM
      ===================================================== */}

      <section className="enquire-section">

        <div className="enquire-grid">

          {/* LEFT SIDE */}

          <div className="enquire-info">

            <div className="section-label">
              <span>02</span>
              <span>YOUR ENQUIRY</span>
            </div>

            <h2>
              Start a
              <br />
              <em>conversation.</em>
            </h2>

            <p>
              Share your requirements with us and continue
              the conversation directly on WhatsApp.
            </p>


            {/* WHATSAPP */}

            <div className="enquire-contact">

              <span>WHATSAPP</span>

              <a
                href="https://wa.me/918660673250"
                target="_blank"
                rel="noopener noreferrer"
              >
                +91 86606 73250
              </a>

            </div>


            {/* PHONE */}

            <div className="enquire-contact">

              <span>PHONE</span>

              <a href="tel:+918660673250">
                +91 86606 73250
              </a>

            </div>


            {/* LOCATION */}

            <div className="enquire-location">

              <span>LOCATION</span>

              <p>
                Bengaluru, Karnataka
                <br />
                India
              </p>

            </div>

          </div>


          {/* RIGHT SIDE */}

          <div className="enquire-form-wrapper">

            <form
              className="enquire-form"
              onSubmit={handleSubmit}
            >

              {/* NAME */}

              <div className="enquire-field">

                <label htmlFor="name">
                  YOUR NAME
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* PHONE */}

              <div className="enquire-field">

                <label htmlFor="phone">
                  PHONE NUMBER
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* EMAIL */}

              <div className="enquire-field">

                <label htmlFor="email">
                  EMAIL ADDRESS
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* INTEREST */}

              <div className="enquire-field">

                <label htmlFor="interest">
                  I'M INTERESTED IN
                </label>

                <select
                  id="interest"
                  name="interest"
                  value={form.interest}
                  onChange={handleChange}
                >

                  <option value="General Enquiry">
                    General Enquiry
                  </option>

                  <option value="Buying a Property">
                    Buying a Property
                  </option>

                  <option value="Investment Opportunity">
                    Investment Opportunity
                  </option>

                  <option value="Site Visit">
                    Site Visit
                  </option>

                  <option value="Project Details">
                    Project Details
                  </option>

                </select>

              </div>


              {/* PROJECT */}

              <div className="enquire-field">

                <label htmlFor="project">
                  PROJECT INTERESTED IN
                </label>

                <select
                  id="project"
                  name="project"
                  value={form.project}
                  onChange={handleChange}
                >

                  <option value="">
                    Select a project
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

                  <option value="Not Sure Yet">
                    I'm not sure yet
                  </option>

                </select>

              </div>


              {/* MESSAGE */}

              <div className="enquire-field">

                <label htmlFor="message">
                  MESSAGE
                </label>

                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us what you're looking for..."
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                />

              </div>


              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="whatsapp-submit"
              >

                <span>
                  CONTINUE ON WHATSAPP
                </span>

                <span className="whatsapp-arrow">
                  ↗
                </span>

              </button>


              <p className="form-note">
                Your enquiry will open in WhatsApp with the
                details you've provided.
              </p>

            </form>

          </div>

        </div>

      </section>


      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className="enquire-bottom">

        <div className="enquire-bottom-inner">

          <span>
            PREFER TO SPEAK DIRECTLY?
          </span>

          <a href="tel:+918660673250">
            +91 86606 73250
          </a>

        </div>

      </section>

    </main>
  );
}

export default Enquire;