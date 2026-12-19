
import { Link } from "react-router-dom";
function MySubmissions({ codes = [], user }) {
  const myCodes = codes.filter(
    (item) => item.author === user?.name
  );

  return (
    <div className="my-submissions-page">
      <div className="submissions-header">
        <div>
          <span className="dashboard-label">YOUR WORK</span>
          <h1>My Submissions 📁</h1>
          <p>Manage and explore the code you have shared.</p>
        </div>

        <Link to="/submit" className="dashboard-submit-btn">
          + Submit New Code
        </Link>
      </div>

      <div className="submission-count">
        <span>Total My Submissions</span>
        <strong>{myCodes.length}</strong>
      </div>

      {myCodes.length === 0 ? (
        <div className="empty-state">
          <span>📂</span>
          <h3>No submissions yet</h3>
          <p>You haven't shared any code with the community.</p>
          <Link to="/submit">Submit Your First Code</Link>
        </div>
      ) : (
        <div className="code-list">
          {myCodes.map((item) => (
            <div
              className="code-card"
              key={item.id || item._id}
            >
              <div className="code-card-header">
                <h3>{item.title}</h3>
                <span className="language-badge">
                  {item.language}
                </span>
              </div>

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
          ))}
        </div>
      )}
    </div>
  );
}

export default MySubmissions;
