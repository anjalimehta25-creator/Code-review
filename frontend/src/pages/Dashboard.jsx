import { Link } from "react-router-dom";
function Dashboard({ codes = [], user, reviews = [] }) {
  const myCodes = codes.filter((item) => item.author === user?.name);
  const myReviews = reviews.filter((item) => item.author === user?.name);

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="dashboard-label">OVERVIEW</span>
          <h1>Welcome back, {user?.name}! 👋</h1>
          <p>Explore code, share knowledge and improve your skills.</p>
        </div>

        <Link to="/submit" className="dashboard-submit-btn">
          + Submit New Code
        </Link>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-card-top">
            <span>Total Submissions</span>
            <span className="stat-icon">💻</span>
          </div>
          <h2>{codes.length}</h2>
          <p>Code submissions on platform</p>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span>My Submissions</span>
            <span className="stat-icon">📁</span>
          </div>
          <h2>{myCodes.length}</h2>
          <p>Codes shared by you</p>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span>Reviews Received</span>
            <span className="stat-icon">⭐</span>
          </div>
          <h2>{myReviews.length}</h2>
          <p>Reviews on your submissions</p>
        </div>
      </div>

      <div className="recent-section">
        <div className="section-header">
          <div>
            <h2>Recent Code Submissions</h2>
            <p>Explore recently shared code from developers.</p>
          </div>

          <Link to="/explore" className="view-all-link">
            View All →
          </Link>
        </div>

        <div className="code-list">
          {codes.length > 0 ? (
            codes.map((item) => (
              <div className="code-card" key={item.id || item._id}>
                <div className="code-card-header">
                  <h3>{item.title}</h3>
                  <span className="language-badge">{item.language}</span>
                </div>

                <p className="code-author">👤 {item.author}</p>

                <Link
                  to={`/code/${item.id || item._id}`}
                  className="code-details-link"
                >
                  View Details →
                </Link>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <span>📭</span>
              <h3>No submissions yet</h3>
              <p>Be the first to share your code with the community.</p>
              <Link to="/submit">Submit Your First Code</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
