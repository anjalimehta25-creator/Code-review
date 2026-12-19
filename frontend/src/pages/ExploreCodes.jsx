import { useState } from "react";
import { Link } from "react-router-dom";

function ExploreCodes({ codes = [] }) {
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("");

  const filtered = codes.filter((item) => {
    const title = item.title || "";
    const itemLanguage = item.language || "";

    return (
      title.toLowerCase().includes(search.toLowerCase()) &&
      (language === "" ||
        itemLanguage.toLowerCase() === language.toLowerCase())
    );
  });

  function clearFilters() {
    setSearch("");
    setLanguage("");
  }

  return (
    <div className="explore-page">
      <div className="explore-header">
        <div>
          <span className="dashboard-label">CODE COMMUNITY</span>
          <h1>Explore Codes 💻</h1>
          <p>Discover projects, learn from developers and share knowledge.</p>
        </div>

        <Link to="/submit" className="dashboard-submit-btn">
          + Submit Code
        </Link>
      </div>

      <div className="filter-container">
        <div className="search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search code by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="">All Languages</option>
          <option value="JavaScript">JavaScript</option>
          <option value="React">React</option>
          <option value="Python">Python</option>
          <option value="Java">Java</option>
          <option value="C++">C++</option>
          <option value="HTML/CSS">HTML/CSS</option>
        </select>

        <button
          type="button"
          className="clear-filter-btn"
          onClick={clearFilters}
        >
          Clear Filters
        </button>
      </div>

      <div className="explore-results">
        <div className="section-header">
          <h2>Available Submissions</h2>
          <span>{filtered.length} Codes Found</span>
        </div>

        <div className="code-list">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <span>🔍</span>
              <h3>No codes found</h3>
              <p>Try another search or change the language filter.</p>
              <button onClick={clearFilters}>Clear Filters</button>
            </div>
          ) : (
            filtered.map((item) => (
              <div className="code-card" key={item.id || item._id}>
                <div className="code-card-header">
                  <h3>{item.title}</h3>
                  <span className="language-badge">{item.language}</span>
                </div>

                <p className="code-author">👤 {item.author}</p>

                <p className="code-description">
                  {item.description || "No description available."}
                </p>

                <Link
                  to={`/code/${item.id || item._id}`}
                  className="code-details-link"
                >
                  View Details →
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default ExploreCodes;
