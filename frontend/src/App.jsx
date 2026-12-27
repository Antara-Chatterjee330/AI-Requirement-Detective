
import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import InputPanel from "./components/InputPanel";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("Analysis Workspace");

  const sampleText =
    "We need a student management system where students can register, log in, view results and submit complaints. Teachers should manage attendance and upload marks. The system should be fast, secure and support many users.";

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
        throw new Error(data.detail || "Analysis failed.");
      }

      setResults(data);
      setActivePage("Analysis Results");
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

  const sections = [
    ["requirements", "Extracted Requirements"],
    ["functional_requirements", "Functional Requirements"],
    ["non_functional_requirements", "Non-Functional Requirements"],
    ["ambiguities", "Ambiguities Detected"],
    ["missing_information", "Missing Information"],
    ["risks", "Potential Risks"],
    ["questions", "Clarification Questions"],
  ];

  const getItems = (key) => {
    return Array.isArray(results?.[key]) ? results[key] : [];
  };

  const formatItem = (item) => {
    if (typeof item === "object" && item !== null) {
      return Object.entries(item)
        .map(([key, value]) => `${key}: ${value}`)
        .join(" | ");
    }

    return String(item);
  };

  const navigation = [
    { name: "Analysis Workspace", icon: "⌕" },
    { name: "Analysis Results", icon: "▤" },
    { name: "Analysis History", icon: "◷" },
    { name: "About Project", icon: "ⓘ" },
  ];

  const summaryCards = [
    ["requirements", "Total Requirements", "▤"],
    ["ambiguities", "Ambiguities", "⚠"],
    ["missing_information", "Missing Information", "⌕"],
    ["risks", "Potential Risks", "◇"],
    ["questions", "Clarification Questions", "❔"],
  ];

  return (
    <div className="app-shell">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">RD</div>

          <div>
            <h2>AI Requirement</h2>
            <span>DETECTIVE</span>
          </div>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="navigation">
          {navigation.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-info">
            <span className="info-icon">✦</span>
            <div>
              <strong>Smart Analysis</strong>
              <p>
                Identify unclear requirements
                before software development.
              </p>
            </div>
          </div>

          <p className="sidebar-version">
            AI REQUIREMENT DETECTIVE · V1.0
          </p>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main-area">

        <Header />

        <div className="page-content">

          {/* WORKSPACE */}

          {activePage === "Analysis Workspace" && (
            <>

              <section className="page-intro">

                <div>
                  <span className="eyebrow">
                    SMART REQUIREMENT ENGINEERING
                  </span>

                  <h1>Analyze Your Software Requirements</h1>

                  <p>
                    Detect ambiguity, missing information and
                    potential risks before software development.
                  </p>
                </div>

                <div className="intro-symbol">⌕</div>

              </section>

              <section className="workspace-layout">

                <div className="workspace-main panel">

                  <div className="panel-heading">
                    <div>
                      <span className="step-label">STEP 01</span>

                      <h2>Project Analysis Workspace</h2>

                      <p>
                        Provide the details of your software project.
                      </p>
                    </div>

                    <span className="panel-number">01</span>
                  </div>

                  <InputPanel
                    projectName={projectName}
                    setProjectName={setProjectName}
                    description={description}
                    setDescription={setDescription}
                    loadSample={loadSample}
                    clearWorkspace={clearWorkspace}
                    analyzeRequirements={analyzeRequirements}
                    loading={loading}
                    error={error}
                  />

                </div>

                <aside className="workspace-side">

                  <div className="panel guidance-panel">

                    <span className="step-label">HOW IT WORKS</span>

                    <h3>From Idea to Clear Requirements</h3>

                    {[
                      ["Input Requirements", "Enter your software project description."],
                      ["Analyze Description", "Analyze the submitted requirements."],
                      ["Detect Issues", "Identify ambiguity and missing information."],
                      ["Generate Report", "Review the analysis results."],
                    ].map(([title, text], index) => (
                      <div className="process-step" key={title}>
                        <span>{String(index + 1).padStart(2, "0")}</span>

                        <div>
                          <strong>{title}</strong>
                          <p>{text}</p>
                        </div>
                      </div>
                    ))}

                  </div>

                  <div className="tip-panel">
                    <span>PRO TIP</span>

                    <p>
                      Include user roles, system features,
                      security expectations and performance
                      requirements for better analysis.
                    </p>
                  </div>

                </aside>

              </section>

              <section className="overview-section">

                <div className="section-heading">
                  <h2>Analysis Capabilities</h2>
                  <p>Explore the major analysis modules.</p>
                </div>

                <div className="module-grid">

                  {[
                    ["01", "Requirement Extraction", "Extract functional and non-functional requirements."],
                    ["02", "Ambiguity Detection", "Identify vague and unclear expressions."],
                    ["03", "Missing Information", "Find incomplete project details."],
                    ["04", "Risk Assessment", "Identify potential project risks."],
                    ["05", "Clarification Questions", "Generate questions for requirement clarification."],
                    ["06", "Requirement Review", "Organize findings for review."],
                  ].map(([number, title, text]) => (
                    <div className="module-card" key={number}>
                      <span>{number}</span>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  ))}

                </div>

              </section>

              {loading && (
                <div className="panel empty-state">
                  <h2>Analyzing Requirements...</h2>
                  <p>Please wait while the analysis is running.</p>
                </div>
              )}

            </>
          )}

          {/* RESULTS */}

          {activePage === "Analysis Results" && (

            <section className="results-page">

              <div className="results-heading">
                <div>
                  <span className="eyebrow">ANALYSIS REPORT</span>

                  <h1>Analysis Results</h1>

                  <p>
                    Project: <strong>{projectName || "Software Project"}</strong>
                  </p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setActivePage("Analysis Workspace")}
                >
                  + New Analysis
                </button>
              </div>

              {results ? (
                <>

                  <div className="summary-grid">

                    {summaryCards.map(([key, title, icon]) => (
                      <div className="summary-card" key={key}>
                        <div className="summary-icon">{icon}</div>
                        <span>{title}</span>
                        <strong>{getItems(key).length}</strong>
                      </div>
                    ))}

                  </div>

                  <div className="results-grid">

                    {sections.map(([key, title], index) => (
                      <div className="result-panel" key={key}>

                        <div className="result-section-heading">
                          <span>{String(index + 1).padStart(2, "0")}</span>

                          <div>
                            <h2>{title}</h2>
                            <p>
                              {getItems(key).length} findings identified
                            </p>
                          </div>
                        </div>

                        {getItems(key).length > 0 ? (
                          <ul className="result-items">
                            {getItems(key).map((item, i) => (
                              <li className="result-item" key={i}>
                                {formatItem(item)}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p>No findings available.</p>
                        )}

                      </div>
                    ))}

                  </div>

                </>
              ) : (
                <div className="panel empty-state">
                  <div className="empty-icon">▤</div>
                  <h2>No Analysis Available</h2>
                  <p>Submit a project description to view results.</p>

                  <button
                    className="primary-button"
                    onClick={() => setActivePage("Analysis Workspace")}
                  >
                    Start Analysis
                  </button>
                </div>
              )}

            </section>
          )}

          {/* HISTORY */}

          {activePage === "Analysis History" && (
            <section className="history-page">

              <span className="eyebrow">PROJECT RECORDS</span>

              <h1>Analysis History</h1>

              <p className="page-description">
                View your previous requirement analysis reports.
              </p>

              <div className="panel empty-state">
                <div className="empty-icon">◷</div>
                <h2>No Saved Analyses</h2>
                <p>
                  Analysis history storage is not yet implemented.
                </p>

                <button
                  className="primary-button"
                  onClick={() => setActivePage("Analysis Workspace")}
                >
                  Start New Analysis
                </button>
              </div>

            </section>
          )}

          {/* ABOUT */}

          {activePage === "About Project" && (
            <section className="about-page">

              <span className="eyebrow">PROJECT OVERVIEW</span>

              <h1>About AI Requirement Detective</h1>

              <p className="page-description">
                A smart software requirement analysis system
                designed to identify ambiguity, missing information
                and potential risks before development.
              </p>

              <div className="panel result-panel">

                <h2>Problem Statement</h2>

                <p>
                  Software projects often face problems because
                  requirements are incomplete, unclear or misunderstood.
                  Early identification of these issues can improve
                  requirement quality.
                </p>

                <h2>Proposed Solution</h2>

                <p>
                  AI Requirement Detective analyzes project descriptions
                  and identifies requirements, ambiguity, missing
                  information, risks and clarification questions.
                </p>

                <h2>Technology Stack</h2>

                <div className="technology-list">
                  <span>React</span>
                  <span>Vite</span>
                  <span>CSS</span>
                  <span>Python</span>
                  <span>FastAPI</span>
                </div>

              </div>

            </section>
          )}

        </div>

        <footer className="app-footer">
          <span>AI Requirement Detective</span>
          <span>Smart Software Requirement Analysis</span>
        </footer>

      </main>

    </div>
  );
}

export default App;
