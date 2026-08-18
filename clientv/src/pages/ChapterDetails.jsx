import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ChapterDetails() {
  const { chapterNumber } = useParams();

  const [chapter, setChapter] = useState(null);
  const [shlokas, setShlokas] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // BOOKMARK ID
  // =========================
  const getBookmarkId = (shloka) => {
    return `${shloka.chapterNumber}-${shloka.verseNumber}`;
  };

  // =========================
  // TOGGLE BOOKMARK
  // =========================
  const toggleBookmark = (shloka) => {
    const savedBookmarks =
      JSON.parse(localStorage.getItem("gitaBookmarks")) || [];

    const bookmarkId = getBookmarkId(shloka);

    const alreadyBookmarked = savedBookmarks.some(
      (bookmark) => bookmark.id === bookmarkId
    );

    let updatedBookmarks;

    if (alreadyBookmarked) {
      // Remove bookmark
      updatedBookmarks = savedBookmarks.filter(
        (bookmark) => bookmark.id !== bookmarkId
      );
    } else {
      // Add bookmark
      const newBookmark = {
        id: bookmarkId,
        chapterNumber: shloka.chapterNumber,
        verseNumber: shloka.verseNumber,
        sanskrit: shloka.sanskrit || "",
        transliteration: shloka.transliteration || "",
        hindiMeaning: shloka.hindiMeaning || "",
        englishMeaning: shloka.englishMeaning || "",
        explanation: shloka.explanation || "",
      };

      updatedBookmarks = [
        ...savedBookmarks,
        newBookmark,
      ];
    }

    localStorage.setItem(
      "gitaBookmarks",
      JSON.stringify(updatedBookmarks)
    );

    setBookmarkedIds(
      updatedBookmarks.map((bookmark) => bookmark.id)
    );
  };

  // =========================
  // FETCH CHAPTER DATA
  // =========================
  useEffect(() => {
    const fetchChapterData = async () => {
      try {
        setLoading(true);
        setError("");

        // Fetch chapter
        const chapterResponse = await fetch(
          `https://gita-mitra-backend.onrender.com/api/chapters/${chapterNumber}`
        );

        if (!chapterResponse.ok) {
          throw new Error("Chapter not found");
        }

        const chapterData = await chapterResponse.json();

        // Fetch shlokas
        const shlokaResponse = await fetch(
          `https://gita-mitra-backend.onrender.com/api/shlokas/chapter/${chapterNumber}`
        );

        if (!shlokaResponse.ok) {
          throw new Error("Failed to load shlokas");
        }

        const shlokaData = await shlokaResponse.json();

        console.log("Chapter:", chapterData);
        console.log("Shlokas:", shlokaData);

        setChapter(chapterData);
        setShlokas(shlokaData);

        // Load saved bookmarks
        const savedBookmarks =
          JSON.parse(localStorage.getItem("gitaBookmarks")) || [];

        setBookmarkedIds(
          savedBookmarks.map((bookmark) => bookmark.id)
        );
      } catch (err) {
        console.error("Chapter Details Error:", err);
        setError("Unable to load chapter information.");
      } finally {
        setLoading(false);
      }
    };

    fetchChapterData();
  }, [chapterNumber]);

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="chapter-loading">
        <div className="loader"></div>

        <h2>Loading Bhagavad Gita...</h2>

        <p>Please wait...</p>
      </div>
    );
  }

  // =========================
  // ERROR
  // =========================
  if (error) {
    return (
      <div className="chapter-error-page">
        <h2>Something went wrong</h2>

        <p>{error}</p>

        <Link to="/chapters">
          ← Back to Chapters
        </Link>
      </div>
    );
  }

  // =========================
  // SAFETY CHECK
  // =========================
  if (!chapter) {
    return (
      <div className="chapter-error-page">
        <h2>Chapter not found</h2>

        <Link to="/chapters">
          ← Back to Chapters
        </Link>
      </div>
    );
  }

  // =========================
  // PAGE
  // =========================
  return (
    <div className="chapter-details-page">

      {/* =========================
          NAVBAR
      ========================= */}
      <nav className="chapter-navbar">

        <Link to="/" className="chapter-logo">
          🕉️ GitaMitra
        </Link>

        <div className="chapter-nav-links">

          <Link to="/">
            Home
          </Link>

          <Link to="/chapters">
            Chapters
          </Link>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/bookmarks">
            Bookmarks
          </Link>

        </div>

      </nav>

      {/* =========================
          CHAPTER HEADER
      ========================= */}
      <header className="chapter-details-header">

        <div className="chapter-big-number">
          {chapter.chapterNumber}
        </div>

        <p>
          CHAPTER {chapter.chapterNumber}
        </p>

        <h1>
          {chapter.name}
        </h1>

        <h3>
          {chapter.sanskritName}
        </h3>

        <p className="chapter-details-description">
          {chapter.description}
        </p>

        <div className="chapter-stats">

          <span>
            📖 {chapter.totalVerses} Verses
          </span>

          <span>
            🕉️ Bhagavad Gita
          </span>

        </div>

      </header>

      {/* =========================
          SHLOKAS
      ========================= */}
      <main className="shlokas-container">

        <div className="shlokas-heading">

          <div>

            <p>
              DIVINE WISDOM
            </p>

            <h2>
              Chapter {chapter.chapterNumber} Shlokas
            </h2>

          </div>

          <span>
            {shlokas.length} Available
          </span>

        </div>

        {shlokas.length === 0 ? (

          <div className="no-shlokas">

            <div>
              📜
            </div>

            <h3>
              Shlokas are coming soon
            </h3>

            <p>
              The Sanskrit verses and their meanings
              will appear here.
            </p>

          </div>

        ) : (

          <div className="shloka-list">

            {shlokas.map((shloka) => {

              const bookmarkId = getBookmarkId(shloka);

              const isBookmarked =
                bookmarkedIds.includes(bookmarkId);

              return (
                <article
                  className="shloka-card"
                  key={shloka._id}
                >

                  {/* =========================
                      VERSE HEADER
                  ========================= */}
                  <div className="shloka-top">

                    <span className="verse-number">
                      Verse {shloka.verseNumber}
                    </span>

                    <button
                      type="button"
                      className={`bookmark-button ${
                        isBookmarked
                          ? "bookmarked"
                          : ""
                      }`}
                      onClick={() =>
                        toggleBookmark(shloka)
                      }
                      title={
                        isBookmarked
                          ? "Remove Bookmark"
                          : "Add Bookmark"
                      }
                    >
                      {isBookmarked ? "♥" : "♡"}
                    </button>

                  </div>

                  {/* =========================
                      SANSKRIT
                  ========================= */}
                  {shloka.sanskrit && (
                    <div className="sanskrit-section">

                      <h4>
                        Sanskrit
                      </h4>

                      <p>
                        {shloka.sanskrit}
                      </p>

                    </div>
                  )}

                  {/* =========================
                      TRANSLITERATION
                  ========================= */}
                  {shloka.transliteration && (
                    <div className="meaning-section">

                      <h4>
                        Transliteration
                      </h4>

                      <p>
                        {shloka.transliteration}
                      </p>

                    </div>
                  )}

                  {/* =========================
                      HINDI
                  ========================= */}
                  {shloka.hindiMeaning && (
                    <div className="meaning-section">

                      <h4>
                        🇮🇳 Hindi Meaning
                      </h4>

                      <p>
                        {shloka.hindiMeaning}
                      </p>

                    </div>
                  )}

                  {/* =========================
                      ENGLISH
                  ========================= */}
                  {shloka.englishMeaning && (
                    <div className="meaning-section">

                      <h4>
                        🌍 English Meaning
                      </h4>

                      <p>
                        {shloka.englishMeaning}
                      </p>

                    </div>
                  )}

                  {/* =========================
                      EXPLANATION
                  ========================= */}
                  {shloka.explanation && (
                    <div className="explanation-section">

                      <h4>
                        💡 Explanation
                      </h4>

                      <p>
                        {shloka.explanation}
                      </p>

                    </div>
                  )}

                </article>
              );
            })}

          </div>

        )}

      </main>

      {/* =========================
          FOOTER
      ========================= */}
      <footer className="chapter-details-footer">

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
}

export default ChapterDetails;