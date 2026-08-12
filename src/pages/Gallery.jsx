import { useState } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./Gallery.css";

const galleryImages = [
  {
    id: 1,
    category: "Architecture",
    title: "Contemporary Architecture",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 2,
    category: "Landscape",
    title: "Green Landscapes",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 3,
    category: "Lifestyle",
    title: "Modern Living",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 4,
    category: "Architecture",
    title: "Modern Residence",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 5,
    category: "Landscape",
    title: "Open Green Spaces",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 6,
    category: "Lifestyle",
    title: "Thoughtful Interiors",
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 7,
    category: "Architecture",
    title: "Designed Spaces",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 8,
    category: "Landscape",
    title: "Nature & Community",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
  },
];

const filters = [
  "All",
  "Architecture",
  "Landscape",
  "Lifestyle",
];

function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeFilter === "All"
      ? galleryImages
      : galleryImages.filter(
          (item) => item.category === activeFilter
        );

  return (
    <main className="gallery-page">

      {/* =========================
          HERO
      ========================= */}

      <section className="gallery-hero">
        <div className="gallery-container gallery-hero-inner">

          <div className="gallery-hero-content">

            <div className="gallery-section-label">
              <span>04</span>
              <span>OUR GALLERY</span>
            </div>

            <h1>
              Spaces worth
              <br />
              <em>remembering.</em>
            </h1>

            <p>
              A visual collection of architectural ideas,
              landscapes and spaces imagined for better living.
            </p>

          </div>

          <div className="gallery-hero-number">
            04
          </div>

        </div>
      </section>


      {/* =========================
          FILTERS
      ========================= */}

      <section className="gallery-controls">
        <div className="gallery-container gallery-controls-inner">

          <div className="gallery-filter-list">

            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={
                  activeFilter === filter
                    ? "gallery-filter active"
                    : "gallery-filter"
                }
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}

          </div>

          <div className="gallery-count">
            {filteredImages.length
              .toString()
              .padStart(2, "0")}{" "}
            PROJECT VIEWS
          </div>

        </div>
      </section>


      {/* =========================
          GALLERY GRID
      ========================= */}

      <section className="gallery-grid-section">
        <div className="gallery-container">

          <div className="gallery-grid">

            {filteredImages.map((item) => (
              <article
                key={item.id}
                className="gallery-card"
                onClick={() => setSelectedImage(item)}
              >

                <div className="gallery-image-wrapper">

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />

                  <div className="gallery-image-overlay">

                    <div className="gallery-image-info">

                      <span>
                        {item.category}
                      </span>

                      <h3>
                        {item.title}
                      </h3>

                    </div>

                    <div className="gallery-arrow">
                      <ArrowUpRight size={20} />
                    </div>

                  </div>

                </div>

              </article>
            ))}

          </div>

        </div>
      </section>


      {/* =========================
          FEATURED PROJECT
      ========================= */}

      <section className="gallery-featured">

        <div className="gallery-featured-image">

          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90"
            alt="AG Green Valley"
          />

        </div>

        <div className="gallery-featured-content">

          <div className="gallery-section-label">
            FEATURED PROJECT
          </div>

          <h2>
            AG Green
            <br />
            <em>Valley.</em>
          </h2>

          <p>
            A premium plotted development concept imagined
            around greenery, connectivity and contemporary
            community living.
          </p>

          <Link
            to="/projects/ag-green-valley"
            className="gallery-project-link"
          >
            Explore Project
            <ArrowUpRight size={17} />
          </Link>

        </div>

      </section>


      {/* =========================
          CTA
      ========================= */}

      <section className="gallery-cta">

        <div className="gallery-section-label">
          HAVE A PROJECT IN MIND?
        </div>

        <h2>
          Let's create
          <br />
          <em>something remarkable.</em>
        </h2>

        <Link
          to="/contact"
          className="gallery-cta-button"
        >
          Start a Conversation
          <ArrowUpRight size={17} />
        </Link>

      </section>


      {/* =========================
          LIGHTBOX
      ========================= */}

      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >

          <button
            className="gallery-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
            type="button"
          >
            <X size={28} />
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
            />

            <div className="gallery-lightbox-caption">

              <span>
                {selectedImage.category}
              </span>

              <h3>
                {selectedImage.title}
              </h3>

            </div>

          </div>

        </div>
      )}

    </main>
  );
}

export default Gallery;