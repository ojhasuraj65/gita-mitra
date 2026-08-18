import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Chapters = () => {
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchChapters = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
       "https://gita-mitra-backend.onrender.com/api/chapters"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch chapters");
      }

      const data = await response.json();

      setChapters(data);
    } catch (err) {
      console.error("Chapter fetch error:", err);
      setError("Unable to load Bhagavad Gita chapters.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChapters();
  }, []);

  return (
    <div className="chapters-page">

      {/* ================= NAVBAR ================= */}

      <nav className="chapters-nav">

        <Link to="/" className="chapters-logo">
          🕉️ GitaMitra
        </Link>

        <div className="chapters-nav-links">

          <Link to="/">
            Home
          </Link>

          <Link to="/chapters">
            Chapters
          </Link>

          <Link to="/dashboard">
            Dashboard
          </Link>

        </div>

      </nav>


      {/* ================= HEADER ================= */}

      <section className="chapters-header">

        <div className="chapter-om">
          ॐ
        </div>

        <p className="chapter-small-title">
          श्रीमद्भगवद्गीता
        </p>

        <h1>
          Bhagavad Gita
        </h1>

        <p>
          Explore the timeless wisdom of Lord Krishna
          through all 18 chapters of the Bhagavad Gita.
        </p>

      </section>


      {/* ================= CHAPTERS ================= */}

      <main className="chapters-container">

        <div className="chapters-title">

          <div>

            <h2>
              18 Chapters
            </h2>

            <p>
              Choose a chapter to begin your spiritual journey.
            </p>

          </div>

          <span>
            {chapters.length} Chapters
          </span>

        </div>


        {/* LOADING */}

        {loading && (

          <div className="chapters-message">

            <div className="loader"></div>

            <p>
              Loading chapters...
            </p>

          </div>

        )}


        {/* ERROR */}

        {!loading && error && (

          <div className="chapters-error">

            <p>
              {error}
            </p>

            <button onClick={fetchChapters}>
              Try Again
            </button>

          </div>

        )}


        {/* CHAPTER GRID */}

        {!loading && !error && (

          <div className="chapter-grid">

            {chapters.map((chapter) => (

              <Link
                key={chapter._id}
                to={`/chapters/${chapter.chapterNumber}`}
                className="chapter-card"
              >

                {/* Chapter Number */}

                <div className="chapter-number">
                  {chapter.chapterNumber}
                </div>


                {/* Content */}

                <div className="chapter-content">

                  <p className="chapter-label">
                    CHAPTER {chapter.chapterNumber}
                  </p>

                  <h3>
                    {chapter.name}
                  </h3>

                  <p className="chapter-sanskrit">
                    {chapter.sanskritName}
                  </p>

                  <p className="chapter-description">
                    {chapter.description}
                  </p>


                  {/* Footer */}

                  <div className="chapter-footer">

                    <span>
                      📖 {chapter.totalVerses} Verses
                    </span>

                    <span className="read-link">
                      Read →
                    </span>

                  </div>

                </div>

              </Link>

            ))}

          </div>

        )}

      </main>


      {/* ================= FOOTER ================= */}

      <footer className="chapters-footer">

        <h3>
          🕉️ GitaMitra
        </h3>

        <p>
          Discover wisdom. Find peace. Live with purpose.
        </p>

        <p>
          © 2026 GitaMitra
        </p>

      </footer>

    </div>
  );
};

export default Chapters;