import { useState } from "react";
import { useParams, Link } from "react-router-dom";

function CodeDetails({ codes = [], onReview }) {
  const { id } = useParams();
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  const selected = codes.find(
    (item) => String(item.id || item._id) === String(id)
  );

  function handleSubmit(e) {
    e.preventDefault();

    if (!selected || !feedback.trim()) return;

    setLoading(true);

    try {
      onReview(selected, feedback.trim());
      alert("Feedback submitted successfully!");
      setFeedback("");
    } catch (error) {
      alert(error.message || "Failed to submit feedback.");
    } finally {
      setLoading(false);
    }
  }

  if (!selected) {
    return (
      <div className="empty-state">
        <h2>Code not found</h2>
        <p>The requested code submission does not exist.</p>
        <Link to="/explore">Back to Explore Codes</Link>
      </div>
    );
  }

  return (
    <div className="details-container">
      <div className="details-header">
        <div>
          <span className="dashboard-label">CODE DETAILS</span>
          <h1>{selected.title}</h1>
          <p>Review the code and share your suggestions.</p>
        </div>

        <Link to="/explore" className="back-link">
          ← Back to Explore
        </Link>
      </div>

      <div className="details-info">
        <div className="info-item">
          <span>Author</span>
          <strong>👤 {selected.author}</strong>
        </div>

        <div className="info-item">
          <span>Language</span>
          <strong>💻 {selected.language}</strong>
        </div>
      </div>

      <div className="description-section">
        <h2>About this Code</h2>
        <p>{selected.description || "No description available."}</p>
      </div>

      <div className="code-section">
        <div className="code-section-header">
          <h2>Source Code</h2>
          <span>{selected.language}</span>
        </div>

        <pre className="code-box">
          <code>{selected.code}</code>
        </pre>
      </div>

      <div className="feedback-section">
        <h2>Share Your Feedback</h2>
        <p>Help the developer improve their code with constructive feedback.</p>

        <form onSubmit={handleSubmit}>
          <textarea
            required
            minLength={3}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Write your feedback or suggestions here..."
          />

          <button type="submit" disabled={loading || !feedback.trim()}>
            {loading ? "Submitting..." : "Submit Feedback"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CodeDetails;
