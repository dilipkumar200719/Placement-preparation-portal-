import "./DashboardComponents.css";

function DailyChallenge() {
  const challenges = [
    {
      title: "💻 Coding",
      task: "Solve Binary Search Problem",
      difficulty: "Medium",
    },
    {
      title: "🧠 Aptitude",
      task: "Probability Quiz",
      difficulty: "Easy",
    },
    {
      title: "🎤 Interview",
      task: "Tell me about yourself",
      difficulty: "HR",
    },
  ];

  return (
    <div className="daily-challenge">
      <h2>🔥 Today's Challenge</h2>

      <div className="challenge-grid">
        {challenges.map((item, index) => (
          <div className="challenge-card" key={index}>
            <h3>{item.title}</h3>

            <p>{item.task}</p>

            <span>{item.difficulty}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DailyChallenge;