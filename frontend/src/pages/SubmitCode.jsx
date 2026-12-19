import { useState } from "react";

function SubmitCode({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("");
  const [description, setDescription] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await onSubmit({
        title: title.trim(),
        language,
        description: description.trim(),
        code: code.trim()
      });

      alert("Code submitted successfully!");

      setTitle("");
      setLanguage("");
      setDescription("");
      setCode("");
    } catch (err) {
      setError(err.message || "Failed to submit code. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="submit-page">
      <div className="submit-header">
        <span className="dashboard-label">SHARE YOUR KNOWLEDGE</span>
        <h1>Submit Your Code 💻</h1>
        <p>Share your code with developers and get valuable feedback.</p>
      </div>

      <form className="page-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Code Title</label>
          <input
            type="text"
            required
            maxLength={100}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter a meaningful code title"
          />
        </div>

        <div className="form-group">
          <label>Programming Language</label>
          <select
            required
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="">Select Language</option>
            <option value="JavaScript">JavaScript</option>
            <option value="React">React</option>
            <option value="Python">Python</option>
            <option value="Java">Java</option>
            <option value="C++">C++</option>
            <option value="HTML/CSS">HTML/CSS</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            required
            maxLength={1000}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Explain what your code does..."
            rows={4}
          />
        </div>

        <div className="form-group">
          <label>Code Content</label>
          <textarea
            required
            className="code-input"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Paste or write your code here..."
            rows={12}
          />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Code →"}
        </button>
      </form>
    </div>
  );
}

export default SubmitCode;
