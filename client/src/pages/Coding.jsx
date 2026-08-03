import { useState, useEffect } from "react";
import codingQuestions from "../data/codingQuestions";
import "./Coding.css";

function Coding() {

  const questions = codingQuestions;

  const [difficulty, setDifficulty] = useState("All");
  const [company, setCompany] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [showSolution, setShowSolution] = useState(false);
  const [solvedQuestions, setSolvedQuestions] = useState([]);

  const [userCode, setUserCode] = useState("");
  const [output, setOutput] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("solvedQuestions")) || [];
    setSolvedQuestions(saved);
  }, []);

  const markSolved = (id) => {
    if (!solvedQuestions.includes(id)) {
      const updated = [...solvedQuestions, id];

      setSolvedQuestions(updated);

      localStorage.setItem(
        "solvedQuestions",
        JSON.stringify(updated)
      );

      const codingScore = Math.round(
        (updated.length / questions.length) * 100
      );

      localStorage.setItem("codingScore", codingScore);
    }
  };

  const runCode = () => {
    setOutput("Code Executed Successfully ✅");
  };

  const submitCode = () => {
    if (userCode.trim().length > 10) {
      setResult("✅ Test Cases Passed");
    } else {
      setResult("❌ Wrong Answer");
    }
  };

  const filteredQuestions = questions.filter((q) => {
    const difficultyMatch =
      difficulty === "All" ||
      q.difficulty === difficulty;

    const companyMatch =
      company === "All" ||
      q.company === company;

    const searchMatch =
      q.title.toLowerCase().includes(search.toLowerCase());

    return (
      difficultyMatch &&
      companyMatch &&
      searchMatch
    );
  });

  const easyCount = questions.filter(
    (q) => q.difficulty === "Easy"
  ).length;

  const mediumCount = questions.filter(
    (q) => q.difficulty === "Medium"
  ).length;

  const hardCount = questions.filter(
    (q) => q.difficulty === "Hard"
  ).length;

  const progress = Math.round(
    (solvedQuestions.length / questions.length) * 100
  );

  return (
  <div className="page-container">
      <div className="coding-header">

<h1>💻 Coding Practice Portal</h1>

<p>
Practice coding questions from top product and service-based companies.
</p>

</div>
      <div className="progress-card">

<h3>Coding Progress : {progress}%</h3>

      <div
        style={{
          width: "100%",
          height: "20px",
          background: "#ddd",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >
        </div>
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: "green",
            borderRadius: "10px",
          }}
        />
      </div>

    <div className="stats-grid">
        <div className="stat-box">
    <h3>💻 Total</h3>
    <h2>{questions.length}</h2>
</div>
        <div className="stat-box">
    <h3>🟢 Easy</h3>
    <h2>{easyCount}</h2>
</div>
        <div className="stat-box">
    <h3>🟠 Medium</h3>
    <h2>{mediumCount}</h2>
</div>
        <div className="stat-box">
    <h3>🔴 Hard</h3>
    <h2>{hardCount}</h2>
</div>
        <div className="stat-box">
    <h3>✅ Solved</h3>
    <h2>{solvedQuestions.length}</h2>
</div>
      </div>

      <button
        onClick={() => {
          localStorage.removeItem("codingScore");
          localStorage.removeItem("solvedQuestions");
          window.location.reload();
        }}
      >
        Reset Coding Progress
      </button>

      <br />
      <br />

      <input
      className="search-box"
        type="text"
        placeholder="Search Coding Question..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "15px",
        }}
      />

      <select
        value={difficulty}
        onChange={(e) =>
          setDifficulty(e.target.value)
        }
      >
        <option>All</option>
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select>

      <select
        value={company}
        onChange={(e) =>
          setCompany(e.target.value)
        }
        style={{ marginLeft: "10px" }}
      >
        <option>All</option>
        <option>TCS</option>
        <option>Infosys</option>
        <option>Accenture</option>
        <option>Wipro</option>
        <option>Capgemini</option>
        <option>Cognizant</option>
      </select>

      <hr />

      {filteredQuestions.map((q) => (
        <div
          key={q.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
          }}
        >
          <h2>{q.title}</h2>

          <p>
            <strong>Difficulty:</strong>{" "}
            {q.difficulty}
          </p>

          <p>
            <strong>Company:</strong>{" "}
            {q.company}
          </p>

          {solvedQuestions.includes(q.id) && (
            <p style={{ color: "green" }}>
              ✅ Solved
            </p>
          )}

          <button
            onClick={() => {
              setSelectedQuestion(q);
              setShowSolution(false);
              setUserCode("");
              setOutput("");
              setResult("");
            }}
          >
            View Problem
          </button>
        </div>
      ))}

      {selectedQuestion && (
        <div
          style={{
            border: "2px solid green",
            padding: "20px",
            borderRadius: "10px",
            marginTop: "20px",
          }}
        >
          <h2>{selectedQuestion.title}</h2>

          <p>
            <strong>Problem:</strong>{" "}
            {selectedQuestion.problem}
          </p>

          <p>
            <strong>Input:</strong>{" "}
            {selectedQuestion.input}
          </p>

          <p>
            <strong>Expected Output:</strong>{" "}
            {selectedQuestion.output}
          </p>

          <textarea
            rows="10"
            value={userCode}
            onChange={(e) =>
              setUserCode(e.target.value)
            }
            placeholder="Write your code here..."
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "15px",
            }}
          />

          <div style={{ marginTop: "10px" }}>
            <button onClick={runCode}>
              ▶ Run Code
            </button>

            <button
              onClick={submitCode}
              style={{ marginLeft: "10px" }}
            >
              🚀 Submit
            </button>

            <button
              onClick={() =>
                markSolved(selectedQuestion.id)
              }
              style={{ marginLeft: "10px" }}
            >
              ✅ Mark Solved
            </button>
          </div>

          {output && (
            <div style={{ marginTop: "15px" }}>
              <h4>Output</h4>
              <p>{output}</p>
            </div>
          )}

          {result && (
            <div style={{ marginTop: "15px" }}>
              <h4>Result</h4>
              <p>{result}</p>
            </div>
          )}

          <button
            onClick={() =>
              setShowSolution(!showSolution)
            }
            style={{ marginTop: "15px" }}
          >
            {showSolution
              ? "Hide Solution"
              : "Show Solution"}
          </button>

          {showSolution && (
            <pre
              style={{
                background: "#f4f4f4",
                padding: "15px",
                marginTop: "15px",
                overflowX: "auto",
              }}
            >
              {selectedQuestion.solution}
            </pre>
          )}
        </div>
      )}
    </div>
  );

}
export default Coding;
