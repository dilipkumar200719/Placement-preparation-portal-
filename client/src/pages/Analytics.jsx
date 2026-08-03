import { useEffect, useState } from "react";
import "./Analytics.css";

function Analytics() {
  const [codingScore, setCodingScore] = useState(0);
  const [aptitudeScore, setAptitudeScore] = useState(0);
  const [interviewScore, setInterviewScore] = useState(0);
  const [profileCompletion, setProfileCompletion] = useState(90);
  const [placementReadiness, setPlacementReadiness] = useState(0);

  useEffect(() => {
    const coding = Number(localStorage.getItem("codingScore")) || 0;
    const aptitude = Number(localStorage.getItem("aptitudeScore")) || 0;
    const interview = Number(localStorage.getItem("interviewScore")) || 0;
    const profile = Number(localStorage.getItem("profileCompletion")) || 90;

    setCodingScore(coding);
    setAptitudeScore(aptitude);
    setInterviewScore(interview);
    setProfileCompletion(profile);

    setPlacementReadiness(
      Math.round((coding + aptitude + interview + profile) / 4)
    );
  }, []);

  return (
    <div className="page-container">

      <h1>📊 Performance Analytics Dashboard</h1>

      <div className="analytics-grid">

        <div className="analytics-card">
          <h3>💻 Coding</h3>
          <h1>{codingScore}%</h1>
        </div>

        <div className="analytics-card">
          <h3>🧠 Aptitude</h3>
          <h1>{aptitudeScore}%</h1>
        </div>

        <div className="analytics-card">
          <h3>🎤 Interview</h3>
          <h1>{interviewScore}%</h1>
        </div>

        <div className="analytics-card">
          <h3>👤 Profile</h3>
          <h1>{profileCompletion}%</h1>
        </div>

      </div>

      <div className="readiness-section">

        <h2>Placement Readiness</h2>

        <div className="progress-bar">

          <div
            className="progress-fill"
            style={{
              width: `${placementReadiness}%`,
            }}
          >
            {placementReadiness}%
          </div>

        </div>

      </div>

      <div className="summary-card">

        <h2>Performance Summary</h2>

        <ul>

          <li>💻 Coding Score : {codingScore}%</li>

          <li>🧠 Aptitude Score : {aptitudeScore}%</li>

          <li>🎤 Interview Score : {interviewScore}%</li>

          <li>👤 Profile Completion : {profileCompletion}%</li>

          <li>🚀 Placement Readiness : {placementReadiness}%</li>

        </ul>

      </div>

      <div className="recommendation">

        <h2>AI Recommendation</h2>

        {placementReadiness >= 80 && (
          <p>🎉 Excellent! You are almost placement ready.</p>
        )}

        {placementReadiness >= 60 &&
          placementReadiness < 80 && (
            <p>
              👍 Good progress. Practice coding regularly.
            </p>
          )}

        {placementReadiness < 60 && (
          <p>
            📚 Improve Coding, Aptitude and Mock Interviews.
          </p>
        )}

      </div>

    </div>
  );
}

export default Analytics;