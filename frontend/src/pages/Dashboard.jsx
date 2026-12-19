
import { Link } from "react-router-dom";

function Dashboard({ codes, user, reviews }) {
  const myCodes = codes.filter((item) => item.author === user.name);
  const myReviews = reviews.filter((item) => item.author === user.name);

  return (
    <div>
      <h1>Welcome, {user.name}!</h1>
      <p>Explore code, share knowledge and improve your skills.</p>

      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Submissions</h3>
          <h2>{codes.length}</h2>
        </div>

        <div className="stat-card">
          <h3>My Submissions</h3>
          <h2>{myCodes.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Reviews Received</h3>
          <h2>{myReviews.length}</h2>
        </div>
      </div>

      <h2>Recent Code Submissions</h2>

      <div className="code-list">
        {codes.map((item) => (
          <div className="code-card" key={item.id}>
            <h3>{item.title}</h3>
            <p>Author: {item.author}</p>
            <p>Language: {item.language}</p>
            <Link to={`/code/${item.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
