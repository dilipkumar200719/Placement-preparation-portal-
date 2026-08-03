import "./DashboardComponents.css";

function StatsCards({
  codingScore,
  aptitudeScore,
  placementReadiness,
}) {
  const stats = [
    {
      title: "💻 Coding",
      value: `${codingScore}%`,
    },
    {
      title: "🧠 Aptitude",
      value: `${aptitudeScore}%`,
    },
    {
      title: "📄 Resume",
      value: "90%",
    },
    {
      title: "🎤 Interviews",
      value: "5",
    },
    {
      title: "💼 Jobs Applied",
      value: "1",
    },
    {
      title: "🚀 Readiness",
      value: `${placementReadiness}%`,
    },
  ];

  return (
    <div className="stats-grid">
      {stats.map((item, index) => (
        <div className="stats-card" key={index}>
          <h3>{item.title}</h3>
          <h1>{item.value}</h1>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;