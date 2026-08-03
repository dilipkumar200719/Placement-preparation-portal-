import "./DashboardComponents.css";

function RecentActivity() {
  const activities = [
    {
      title: "🧠 Aptitude Test Completed",
      time: "2 Hours Ago",
    },
    {
      title: "💻 Solved Two Sum Problem",
      time: "Today",
    },
    {
      title: "📄 Resume Updated",
      time: "Yesterday",
    },
    {
      title: "🎤 Mock Interview Completed",
      time: "Yesterday",
    },
    {
      title: "🏢 Applied for Infosys",
      time: "2 Days Ago",
    },
  ];

  return (
    <div className="recent-activity">
      <h2>📌 Recent Activities</h2>

      <div className="activity-list">
        {activities.map((activity, index) => (
          <div className="activity-card" key={index}>
            <div>
              <h3>{activity.title}</h3>
              <p>{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivity;