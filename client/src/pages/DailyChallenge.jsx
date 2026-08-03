import { useState } from "react";

function DailyChallenge() {
  const challenge = {
    aptitude:
      "A train travels 120 km in 2 hours. What is its speed?",
    answer: "60",
    coding:
      "Write a program to check whether a number is prime.",
  };

  const [userAnswer, setUserAnswer] = useState("");
  const [result, setResult] = useState("");

  const checkAnswer = () => {
    if (userAnswer === challenge.answer) {
      setResult("✅ Correct Answer");
      localStorage.setItem(
        "dailyChallengeCompleted",
        "true"
      );
    } else {
      setResult("❌ Wrong Answer");
    }
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "auto",
        padding: "20px",
      }}
    >
      <h1>🔥 Daily Challenge</h1>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >
        <h2>🧠 Aptitude Challenge</h2>

        <p>{challenge.aptitude}</p>

        <input
          type="text"
          value={userAnswer}
          onChange={(e) =>
            setUserAnswer(e.target.value)
          }
          placeholder="Enter Answer"
        />

        <button
          onClick={checkAnswer}
          style={{ marginLeft: "10px" }}
        >
          Submit
        </button>

        <p>{result}</p>
      </div>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>💻 Coding Challenge</h2>

        <p>{challenge.coding}</p>
      </div>
    </div>
  );
}

export default DailyChallenge;