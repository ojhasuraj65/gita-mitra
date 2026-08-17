import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Bookmarks() {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = () => {
    const savedBookmarks =
      JSON.parse(localStorage.getItem("gitaBookmarks")) || [];

    setBookmarks(savedBookmarks);
  };

  const removeBookmark = (id) => {
    const updatedBookmarks = bookmarks.filter(
      (bookmark) => bookmark.id !== id
    );

    localStorage.setItem(
      "gitaBookmarks",
      JSON.stringify(updatedBookmarks)
    );

    setBookmarks(updatedBookmarks);
  };

  const clearAllBookmarks = () => {
    const confirmClear = window.confirm(
      "Are you sure you want to remove all bookmarks?"
    );

    if (!confirmClear) return;

    localStorage.removeItem("gitaBookmarks");
    setBookmarks([]);
  };

  return (
    <div className="bookmarks-page">

      {/* ================= NAVBAR ================= */}

      <nav className="bookmarks-navbar">

        <Link to="/" className="bookmarks-logo">
          <span>ॐ</span>
          GitaMitra
        </Link>

        <div className="bookmarks-nav-links">
          <Link to="/">Home</Link>

          <Link to="/chapters">
            Chapters
          </Link>

          <Link to="/dashboard">
            Dashboard
          </Link>
        </div>

      </nav>


      {/* ================= HEADER ================= */}

      <header className="bookmarks-header">

        <div className="bookmarks-icon">
          ⭐
        </div>

        <p className="bookmarks-small-title">
          YOUR PERSONAL COLLECTION
        </p>

        <h1>
          My Bookmarks
        </h1>

        <p>
          Keep the verses that inspire you close to your heart.
        </p>

      </header>


      {/* ================= CONTENT ================= */}

      <main className="bookmarks-container">

        <div className="bookmarks-heading">

          <div>
            <p>FAVORITE SHLOKAS</p>

            <h2>
              Saved Wisdom
            </h2>
          </div>

          {bookmarks.length > 0 && (
            <button
              className="clear-bookmarks"
              onClick={clearAllBookmarks}
            >
              🗑 Clear All
            </button>
          )}

        </div>


        {/* ================= EMPTY STATE ================= */}

        {bookmarks.length === 0 ? (

          <div className="bookmarks-empty">

            <div className="empty-icon">
              📖
            </div>

            <h2>
              No bookmarks yet
            </h2>

            <p>
              You haven't saved any shlokas yet.
              Explore the Bhagavad Gita and bookmark
              the verses that inspire you.
            </p>

            <Link
              to="/chapters"
              className="primary-button"
            >
              📚 Explore Chapters
            </Link>

          </div>

        ) : (

          /* ================= BOOKMARK LIST ================= */

          <div className="bookmarks-list">

            {bookmarks.map((bookmark) => (

              <article
                className="bookmark-card"
                key={bookmark.id}
              >

                {/* Top */}

                <div className="bookmark-card-top">

                  <span className="bookmark-verse">
                    Chapter {bookmark.chapterNumber}
                    {" • "}
                    Verse {bookmark.verseNumber}
                  </span>

                  <button
                    className="remove-bookmark"
                    onClick={() =>
                      removeBookmark(bookmark.id)
                    }
                    title="Remove bookmark"
                  >
                    ♥
                  </button>

                </div>


                {/* Sanskrit */}

                <div className="bookmark-sanskrit">

                  <h4>
                    Sanskrit
                  </h4>

                  <p>
                    {bookmark.sanskrit}
                  </p>

                </div>


                {/* Hindi */}

                {bookmark.hindiMeaning && (
                  <div className="bookmark-meaning">

                    <h4>
                      🇮🇳 Hindi Meaning
                    </h4>

                    <p>
                      {bookmark.hindiMeaning}
                    </p>

                  </div>
                )}


                {/* English */}

                {bookmark.englishMeaning && (
                  <div className="bookmark-meaning">

                    <h4>
                      🌍 English Meaning
                    </h4>

                    <p>
                      {bookmark.englishMeaning}
                    </p>

                  </div>
                )}


                {/* Explanation */}

                {bookmark.explanation && (
                  <div className="bookmark-explanation">

                    <h4>
                      💡 Explanation
                    </h4>

                    <p>
                      {bookmark.explanation}
                    </p>

                  </div>
                )}


                {/* Read Chapter */}

                <div className="bookmark-footer">

                  <Link
                    to={`/chapters/${bookmark.chapterNumber}`}
                  >
                    Read Chapter →
                  </Link>

                </div>

              </article>

            ))}

          </div>

        )}

      </main>


      {/* ================= FOOTER ================= */}

      <footer className="bookmarks-footer">

        <h3>
          🕉️ GitaMitra
        </h3>

        <p>
          Discover wisdom. Find peace. Live with purpose.
        </p>

        <p>
          © 2026 GitaMitra. Built with devotion 🙏
        </p>

      </footer>

    </div>
  );
}

export default Bookmarks;