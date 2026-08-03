import "./DashboardComponents.css";

function PlacementReadiness({
  codingScore,
  aptitudeScore,
  profileCompletion,
  placementReadiness,
}) {
  return (
    <div className="placement-card">

      <h2>🚀 Placement Readiness</h2>

      <div className="progress-container">

        <div className="progress-track">

          <div
            className="progress-value"
            style={{
              width: `${placementReadiness}%`,
            }}
          ></div>

        </div>

        <h1>{placementReadiness}%</h1>

      </div>

      <div className="score-grid">

        <div className="score-box">
          <h3>💻 Coding</h3>
          <h2>{codingScore}%</h2>
        </div>

        <div className="score-box">
          <h3>🧠 Aptitude</h3>
          <h2>{aptitudeScore}%</h2>
        </div>

        <div className="score-box">
          <h3>👤 Profile</h3>
          <h2>{profileCompletion}%</h2>
        </div>

      </div>

    </div>
  );
}

export default PlacementReadiness;