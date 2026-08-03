import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      

      <Link to="/dashboard">🏠 Dashboard</Link>
      <Link to="/profile">👤 Profile</Link>
      <Link to="/aptitude">🧠 Aptitude</Link>
      <Link to="/coding">💻 Coding</Link>
      <Link to="/companyquestions">🏢 Companies</Link>
      <Link to="/mockinterview">🎤 Interview</Link>
      <Link to="/resumebuilder">📄 Resume</Link>
      <Link to="/analytics">📊 Analytics</Link>
      <Link to="/leaderboard">🏆 Leaderboard</Link>
    </div>
  );
}

export default Sidebar;