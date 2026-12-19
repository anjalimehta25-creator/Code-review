
import { Link } from "react-router-dom";

function MySubmissions({ codes, user }) {
  const myCodes = codes.filter((item) => item.author === user.name);

  return (
    <div>
      <h1>My Submissions</h1>

      {myCodes.length === 0 ? (
        <p className="empty-state">You have not submitted any code yet.</p>
      ) : (
        <div className="code-list">
          {myCodes.map((item) => (
            <div className="code-card" key={item.id}>
              <h3>{item.title}</h3>
              <p>Language: {item.language}</p>
              <Link to={`/code/${item.id}`}>View Details</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MySubmissions;
