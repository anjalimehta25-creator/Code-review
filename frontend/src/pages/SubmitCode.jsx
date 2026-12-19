
import { useState } from "react";

function SubmitCode({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("");
  const [description, setDescription] = useState("");
  const [code, setCode] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    onSubmit({ title, language, description, code });

    alert("Code submitted successfully!");

    setTitle("");
    setLanguage("");
    setDescription("");
    setCode("");
  }

  return (
    <div className="page-container">
      <h1>Submit Your Code</h1>

      <form className="page-form" onSubmit={handleSubmit}>
        <label>Code Title</label>
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter code title"
        />

        <label>Programming Language</label>
        <select
          required
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="">Select Language</option>
          <option>JavaScript</option>
          <option>React</option>
          <option>Python</option>
          <option>Java</option>
          <option>C++</option>
          <option>HTML/CSS</option>
        </select>

        <label>Description</label>
        <textarea
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your code"
        />

        <label>Code Content</label>
        <textarea
          required
          className="code-input"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Write your code here"
        />

        <button type="submit">Submit Code</button>
      </form>
    </div>
  );
}

export default SubmitCode;
