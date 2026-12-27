
import { useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

const sampleText =
  "We need a student management system where students can register, log in, view results and submit complaints. Teachers should manage attendance and upload marks. The system should be fast, secure and support many users.";

const sections = [
  ["requirements", "Extracted Requirements"],
  ["functional_requirements", "Functional Requirements"],
  ["non_functional_requirements", "Non-Functional Requirements"],
  ["ambiguities", "Ambiguities Detected"],
  ["missing_information", "Missing Information"],
  ["risks", "Potential Risks"],
  ["questions", "Clarification Questions"],
];

function App() {
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadSample = () => {
    setProjectName("Student Management System");
    setDescription(sampleText);
    setResults(null);
    setError("");
  };

  const clearWorkspace = () => {
    setProjectName("");
    setDescription("");
    setResults(null);
    setError("");
  };

  const analyzeRequirements = async () => {
    if (!projectName.trim()) {
      setError("Please enter your project name.");
      return;
    }

    if (!description.trim()) {
      setError("Please enter your project description.");
      return;
    }

    setLoading(true);
    setError("");
    setResults(null);

    try {
      const response = await fetch(`${API_URL}/api/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || data.message || "Analysis failed."
        );
      }

      setResults(data);

      setTimeout(() => {
        document.getElementById("results")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Backend is not running. Please start FastAPI."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const getItems = (key) => {
    const value = results?.[key];

    if (Array.isArray(value)) return value;
    if (value === null || value === undefined) return [];

    return [value];
  };

  const formatItem = (item) => {
    if (typeof item === "object" && item !== null) {
      return Object.entries(item)
        .map(([key, value]) => {
          const formatted =
            typeof value === "object"
              ? JSON.stringify(value)
              : String(value);

          return `${key}: ${formatted}`;
        })
        .join(" | ");
    }

    return String(item);
  };

  const totalFindings = results
    ? sections.reduce(
        (total, [key]) => total + getItems(key).length,
        0
      )
    : 0;

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home">
          <div className="brand-icon">RD</div>
          <div>
            <h2>AI Requirement Detective</h2>
            <p>Smart Software Requirement Analysis</p>
          </div>
        </a>

        <div className="status">
          <span className="status-dot"></span>
          AI Analysis Workspace
        </div>
      </header>

      <main className="page-content" id="home">

        <section className="hero">
          <span className="eyebrow">
            SMART REQUIREMENT ENGINEERING
          </span>

          <h1>
            Analyze Your Software
            <span> Requirements</span>
          </h1>

          <p>
            Detect ambiguity, missing information and potential
            risks before software development begins.
          </p>

          <div className="hero-tags">
            <span>✦ Smart Analysis</span>
            <span>✦ Requirement Detection</span>
            <span>✦ Risk Identification</span>
          </div>
        </section>

        <section className="workspace" id="workspace">
          <div className="section-heading">
            <div>
              <span className="step-label">STEP 01</span>
              <h2>Project Analysis Workspace</h2>
              <p>Provide the details of your software project.</p>
            </div>

            <div className="step-number">01</div>
          </div>

          <div className="input-card">

            <div className="field-group">
              <label htmlFor="projectName">Project Name</label>

              <input
                id="projectName"
                type="text"
                placeholder="e.g. Student Management System"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
            </div>

            <div className="field-group">
              <div className="label-row">
                <label htmlFor="description">
                  Project Description
                </label>
                <span>Required</span>
              </div>

              <textarea
                id="description"
                rows="8"
                placeholder="Describe your software project, its users, features, functionality and expectations..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <div className="textarea-footer">
                <span>
                  Be as detailed as possible for better analysis.
                </span>
                <span>{description.length} characters</span>
              </div>
            </div>

            {error && (
              <div className="error-message">
                ⚠ {error}
              </div>
            )}

            <div className="action-row">
              <button
                className="btn btn-secondary"
                onClick={loadSample}
                disabled={loading}
              >
                ↗ Load Sample
              </button>

              <button
                className="btn btn-secondary"
                onClick={clearWorkspace}
                disabled={loading}
              >
                ↻ Clear
              </button>

              <button
                className="btn btn-primary"
                onClick={analyzeRequirements}
                disabled={loading}
              >
                {loading
                  ? "Analyzing..."
                  : "✦ Analyze Requirements →"}
              </button>
            </div>
          </div>
        </section>

        {loading && (
          <div className="loading-card">
            <div className="loader"></div>
            <h3>Analyzing Your Requirements</h3>
            <p>
              Detecting ambiguities, missing information and risks...
            </p>
          </div>
        )}

        {results && (
          <section className="results-page" id="results">

            <div className="section-heading">
              <div>
                <span className="step-label">STEP 02</span>
                <h2>Analysis Results</h2>
                <p>
                  Analysis report for {projectName}.
                </p>
              </div>

              <div className="step-number">02</div>
            </div>

            <div className="overview-card">
              <div>
                <span className="overview-label">
                  TOTAL FINDINGS
                </span>
                <h2>{totalFindings}</h2>
                <p>
                  Items identified across all analysis categories.
                </p>
              </div>

              <div className="overview-symbol">✦</div>
            </div>

            <div className="summary-grid">
              {sections.map(([key, title], index) => (
                <div className="summary-card" key={key}>
                  <div className="summary-top">
                    <span className="summary-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="summary-symbol">✦</span>
                  </div>

                  <h3>{getItems(key).length}</h3>
                  <p>{title}</p>
                </div>
              ))}
            </div>

            <div className="results-grid">
              {sections.map(([key, title], index) => {
                const items = getItems(key);

                return (
                  <article className="result-panel" key={key}>
                    <div className="result-heading">
                      <span className="result-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3>{title}</h3>

                      <span className="result-count">
                        {items.length}
                      </span>
                    </div>

                    {items.length > 0 ? (
                      <ul>
                        {items.map((item, i) => (
                          <li key={i}>{formatItem(item)}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="empty-result">
                        No findings available.
                      </p>
                    )}
                  </article>
                );
              })}
            </div>

          </section>
        )}

        <footer className="footer">
          <div className="footer-line"></div>
          <p>AI REQUIREMENT DETECTIVE · VERSION 1.0</p>
          <span>Built for smarter software engineering.</span>
        </footer>

      </main>
    </div>
  );
}

export default App;
