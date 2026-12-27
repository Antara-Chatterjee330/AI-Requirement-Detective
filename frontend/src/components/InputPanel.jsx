
function InputPanel({
  projectName,
  setProjectName,
  description,
  setDescription,
  loadSample,
  analyzeRequirements,
  loading,
  error
}) {
  return (
    <div className="workspace-main panel">
      <div className="panel-heading">
        <div>
          <span className="step-label">STEP 01</span>
          <h2>Project Analysis Workspace</h2>
          <p>Provide the details of your software project.</p>
        </div>
        <span className="panel-number">01</span>
      </div>

      <label htmlFor="projectName">Project Name</label>

      <input
        id="projectName"
        className="text-input"
        placeholder="e.g. Student Management System"
        value={projectName}
        onChange={(e) => setProjectName(e.target.value)}
      />

      <div className="textarea-heading">
        <label htmlFor="description">Project Description</label>
        <span>{description.length} characters</span>
      </div>

      <textarea
        id="description"
        className="description-input"
        placeholder="Describe your software project, its features, users, security needs and performance requirements..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="input-footer">
        <span>Be as detailed as possible for better analysis.</span>

        <button
          className="text-button"
          onClick={loadSample}
          type="button"
        >
          ↗ Load sample project
        </button>
      </div>

      {error && (
        <div className="error-message">
          ⚠ {error}
        </div>
      )}

      <div className="workspace-actions">
        <button
          className="primary-button"
          onClick={analyzeRequirements}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "✦ Analyze Requirements"}
        </button>
      </div>
    </div>
  );
}

export default InputPanel;
