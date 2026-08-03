import { useEffect, useState } from "react";
import API from "../api/api";

function Results() {
  const [results, setResults] = useState([]);

  async function loadResults() {
  try {
    const response = await API.get("/results");
    setResults(response.data);
  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  loadResults();
}, []);
  const totalTests = results.length;

  const highestScore =
    results.length > 0
      ? Math.max(...results.map((r) => r.score))
      : 0;

  const averagePercentage =
    results.length > 0
      ? (
          results.reduce(
            (sum, r) => sum + r.percentage,
            0
          ) / results.length
        ).toFixed(2)
      : 0;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Performance Analytics</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "8px",
            width: "200px",
          }}
        >
          <h3>Tests Attempted</h3>
          <p>{totalTests}</p>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "8px",
            width: "200px",
          }}
        >
          <h3>Highest Score</h3>
          <p>{highestScore}</p>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "8px",
            width: "200px",
          }}
        >
          <h3>Average %</h3>
          <p>{averagePercentage}%</p>
        </div>
      </div>

      <hr />

      <h2>Test History</h2>

      {results.map((result) => (
        <div
          key={result._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <p>
            <strong>User:</strong>
            {" "}
            {result.username}
          </p>

          <p>
            <strong>Score:</strong>
            {" "}
            {result.score}
          </p>

          <p>
            <strong>Percentage:</strong>
            {" "}
            {result.percentage}%
          </p>

          <p>
            <strong>Test:</strong>
            {" "}
            {result.testType}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Results;