import { Link } from "react-router-dom";
import "./DashboardComponents.css";

function QuickActions() {
  const actions = [
    {
      title: "💻 Coding",
      path: "/coding",
    },
    {
      title: "🧠 Aptitude",
      path: "/aptitude",
    },
    {
      title: "📄 Resume",
      path: "/resumebuilder",
    },
    {
      title: "🎤 Interview",
      path: "/mockinterview",
    },
  ];

  return (
    <div className="quick-actions">
      <h2>⚡ Quick Actions</h2>

      <div className="quick-grid">
        {actions.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className="quick-card"
          >
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default QuickActions;