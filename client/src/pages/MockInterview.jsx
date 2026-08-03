
import { useState } from "react";
import "./MockInterview.css";

function MockInterview() {
  const questions = [
    {
      category: "HR",
      difficulty: "Easy",
      question: "Tell me about yourself."
    },
    {
      category: "HR",
      difficulty: "Easy",
      question: "Why should we hire you?"
    },
    {
      category: "HR",
      difficulty: "Medium",
      question: "What are your strengths?"
    },
    {
      category: "HR",
      difficulty: "Medium",
      question: "What are your weaknesses?"
    },
    {
      category: "Technical",
      difficulty: "Easy",
      question: "What is React?"
    },
    {
      category: "Technical",
      difficulty: "Medium",
      question:
        "Difference between Array and Linked List?"
    },
    {
      category: "Technical",
      difficulty: "Hard",
      question: "Explain OOP concepts."
    },
    {
      category: "Technical",
      difficulty: "Medium",
      question: "What is MongoDB?"
    }
  ];

  const TOTAL_QUESTIONS = 5;

  const [currentQuestion, setCurrentQuestion] =
    useState(null);

  const [rating, setRating] = useState(0);

  const [ratings, setRatings] = useState([]);

  const [completed, setCompleted] =
    useState(false);

  const startInterview = () => {
    const random =
      questions[
        Math.floor(
          Math.random() * questions.length
        )
      ];

    setCurrentQuestion(random);
  };

  const submitAnswer = () => {
    if (rating === 0) {
      alert("Please rate your answer.");
      return;
    }

    const updatedRatings = [
      ...ratings,
      rating,
    ];

    setRatings(updatedRatings);

    const averagePercent = Math.round(
      (
        updatedRatings.reduce(
          (a, b) => a + b,
          0
        ) / updatedRatings.length
      ) * 20
    );

    localStorage.setItem(
      "interviewScore",
      averagePercent
    );

    setRating(0);

    if (
      updatedRatings.length >=
      TOTAL_QUESTIONS
    ) {
      setCompleted(true);
      return;
    }

    const random =
      questions[
        Math.floor(
          Math.random() * questions.length
        )
      ];

    setCurrentQuestion(random);
  };

  const averageRating =
    ratings.length > 0
      ? (
          ratings.reduce(
            (a, b) => a + b,
            0
          ) / ratings.length
        ).toFixed(1)
      : 0;

  const readiness =
    ratings.length > 0
      ? Math.round(
          Number(averageRating) * 20
        )
      : 0;

  return (
   <div className="mock-container">
      <div className="mock-header">
  <h1>🎤 AI Mock Interview Simulator</h1>
  <p>Practice HR & Technical interview questions just like a real placement interview.</p>
</div>

      {!currentQuestion &&
        !completed && (
          <button
            onClick={startInterview}
          >
            Start Interview
          </button>
        )}

      {currentQuestion &&
        !completed && (
          <div className="mock-card">
            <h3>
              Question{" "}
              {ratings.length + 1} of{" "}
              {TOTAL_QUESTIONS}
            </h3>

            <h4>
              Category:{" "}
              {
                currentQuestion.category
              }
            </h4>

            <h4>
              Difficulty:{" "}
              {
                currentQuestion.difficulty
              }
            </h4>

            <h2>
              {
                currentQuestion.question
              }
            </h2>

            <textarea
              className="mock-textarea"
              rows="6"
              placeholder="Type your answer here..."
              style={{
                width: "100%",
                marginTop: "15px",
              }}
            />

            <div
              style={{
                marginTop: "15px",
                border:
                  "1px solid #ddd",
                padding: "10px",
              }}
            >
              <h4>
                Suggested Tips
              </h4>

              <ul>
                <li>
                  Speak confidently
                </li>
                <li>
                  Give examples
                </li>
                <li>
                  Keep answers
                  concise
                </li>
                <li>
                  Highlight
                  technical skills
                </li>
              </ul>
            </div>

            <h3>
              Rate Your Answer
            </h3>

            <div className="rating-buttons">
              {[1, 2, 3, 4, 5].map(
                (star) => (
                  <button
                    key={star}
                    onClick={() =>
                      setRating(
                        star
                      )
                    }
                  >
                    ⭐ {star}
                  </button>
                )
              )}
            </div>

            <button
              onClick={
                submitAnswer
              }
              style={{
                marginTop:
                  "20px",
              }}
            >
              Next Question
            </button>
          </div>
        )}

      {completed && (
       <div className="mock-card">
          <h1>
            📊 Interview Report
          </h1>

          <h3>
            Questions
            Attempted:{" "}
            {
              ratings.length
            }
          </h3>

          <h3>
            Average Rating:{" "}
            {
              averageRating
            }
            /5
          </h3>

          <h3>
            Interview Score:{" "}
            {readiness}%
          </h3>

          {readiness >= 80 ? (
            <h2>
              🎉 Excellent
              Interview
              Performance
            </h2>
          ) : readiness >=
            60 ? (
            <h2>
              👍 Good
              Performance
            </h2>
          ) : (
            <h2>
              📚 Needs More
              Practice
            </h2>
          )}

          <h3>
            Placement
            Readiness:
            {" "}
            {readiness}%
          </h3>

          <button
            onClick={() =>
              window.location.reload()
            }
          >
            Restart
            Interview
          </button>
        </div>
      )}
    </div>
  );
}

export default MockInterview;
