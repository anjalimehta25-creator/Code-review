
import { useState } from "react";
import { useParams } from "react-router-dom";

function CodeDetails({ codes, onReview }) {
  const { id } = useParams();
  const [feedback, setFeedback] = useState("");

  const selected = codes.find((item) => item.id === Number(id));

  function handleSubmit(e) {
    e.preventDefault();

    onReview(selected, feedback);
    alert("Feedback submitted!");
    setFeedback("");
  }

  if (!selected) return <h2>Code not found</h2>;

  return (
    <div className="details-container">
      <h1>{selected.title}</h1>
      <p>Author: {selected.author}</p>
      <p>Language: {selected.language}</p>
      <p>{selected.description}</p>

      <pre className="code-box">{selected.code}</pre>

      <div className="feedback-section">
        <h2>Give Feedback</h2>

        <form onSubmit={handleSubmit}>
          <textarea
            required
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Write constructive feedback"
          />

          <button type="submit">Submit Feedback</button>
        </form>
      </div>
    </div>
  );
}

export default CodeDetails;
