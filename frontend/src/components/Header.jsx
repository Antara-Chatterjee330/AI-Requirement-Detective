
import { ShieldCheck, Activity } from "lucide-react";

function Header({ backendStatus = "Checking" }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-icon">
          <ShieldCheck size={24} />
        </div>

        <div>
          <h2>AI Requirement Detective</h2>
          <span>SMART SOFTWARE ANALYSIS</span>
        </div>
      </div>

      <div className="backend-indicator">
        <Activity size={17} />
        <span>AI Analysis Workspace</span>
      </div>
    </header>
  );
}

export default Header;
