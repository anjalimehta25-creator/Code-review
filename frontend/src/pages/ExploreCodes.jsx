
import { useState } from "react";
import { Link } from "react-router-dom";

function ExploreCodes({ codes }) {
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("");

  const filtered = codes.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) &&
    (language === "" || item.language === language)
  );

  return (
    <div>
      <h1>Explore Codes</h1>

      <div className="filter-container">
        <input
          placeholder="Search by title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="">All Languages</option>
          <option>JavaScript</option>
          <option>React</option>
          <option>Python</option>
          <option>Java</option>
          <option>C++</option>
          <option>HTML/CSS</option>
        </select>
      </div>

      <div className="code-list">
        {filtered.length === 0 ? (
          <p>No codes found.</p>
        ) : (
          filtered.map((item) => (
            <div className="code-card" key={item.id}>
              <h3>{item.title}</h3>
              <p>Author: {item.author}</p>
              <p>Language: {item.language}</p>
              <Link to={`/code/${item.id}`}>View Details</Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ExploreCodes;
