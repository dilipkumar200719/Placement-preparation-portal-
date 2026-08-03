import "./Leaderboard.css";

function Leaderboard() {
  const students = [
    { rank: 1, name: "Dilip Kumar", score: 95 },
    { rank: 2, name: "Student A", score: 92 },
    { rank: 3, name: "Student B", score: 89 },
    { rank: 4, name: "Student C", score: 85 },
    { rank: 5, name: "Student D", score: 82 },
  ];

  const getMedal = (rank) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return "🏅";
  };

  return (
    <div className="page-container">
      <h1>🏆 Placement Leaderboard</h1>
      <p>Top performers based on overall placement preparation score.</p>

      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>Medal</th>
            <th>Rank</th>
            <th>Name</th>
            <th>Score</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.rank}>
              <td>{getMedal(student.rank)}</td>
              <td>{student.rank}</td>
              <td>{student.name}</td>
              <td>{student.score}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Leaderboard;