import { useState, useEffect } from "react";

import aptitudeQuestions from "../data/aptitudeQuestions";
import "./Aptitude.css";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";

function Aptitude() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const loadQuestions = () => {
  const shuffled = [...aptitudeQuestions]
    .sort(() => Math.random() - 0.5)
    .slice(0, 20);

  setQuestions(shuffled);
};

  useEffect(() => {
    loadQuestions();
  }, []);

  const handleOptionChange = (questionIndex, option) => {
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: option,
    }));
  };

  const handleSubmit = () => {
let totalScore = 0;

questions.forEach((q, index) => {
if (answers[index] === q.answer) {
totalScore++;
}
});

const aptitudePercentage = Math.round(
(totalScore / questions.length) * 100
);

localStorage.setItem(
"aptitudeScore",
aptitudePercentage
);

setScore(totalScore);
setSubmitted(true);
};


  useEffect(() => {
    if (submitted || timeLeft <= 0) return;

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, submitted]);

  useEffect(() => {
    if (timeLeft === 0 && !submitted) {
      handleSubmit();
    }
  }, [timeLeft]);

  const percentage =
    questions.length > 0
      ? ((score / questions.length) * 100).toFixed(2)
      : 0;

  const attemptedQuestions = Object.keys(answers).length;
  const wrongAnswers = attemptedQuestions - score;

  if (questions.length === 0) {
  return (
    <>
      <Sidebar />
      <TopNavbar />

      <div className="page-container">
        <div style={{ marginTop: "20px" }}>
          <h2>Loading Questions...</h2>
        </div>
      </div>
    </>
  );
}
  const q = questions[currentQuestion];

  
   return (
<>
<Sidebar />
<TopNavbar />



<div className="page-container">
  <div className="content-wrapper">
      <h1>🚀 Placement Aptitude Test</h1>
      <div className="exam-info">

<div className="info-card">

<h3>Questions</h3>

<h2>{questions.length}</h2>

</div>

<div className="info-card">

<h3>Attempted</h3>

<h2>{attemptedQuestions}</h2>

</div>

<div className="info-card">

<h3>Remaining</h3>

<h2>{questions.length-attemptedQuestions}</h2>

</div>

<div className="info-card">

<h3>Time Left</h3>

<h2>

{Math.floor(timeLeft/60)}:

{String(timeLeft%60).padStart(2,"0")}

</h2>

</div>

</div>

      {!submitted && (
        <>
          <h2>
            ⏰ Time Left: {Math.floor(timeLeft / 60)}:
            {String(timeLeft % 60).padStart(2, "0")}
          </h2>

          

          <p>
            Attempted: {attemptedQuestions} / {questions.length}
          </p>
        </>
      )}

      {!submitted ? (
        <>
          <div className="question-card">
            <div className="question-palette">

{questions.map((_,index)=>(

<button

key={index}

className={

currentQuestion===index

? "active-question"

: answers[index]

? "answered"

: ""

}

onClick={()=>setCurrentQuestion(index)}

>

{index+1}

</button>

))}

</div>
            <h3>
              Question {currentQuestion + 1} of {questions.length}
            </h3>

            <h2 className="question-title">
    {q.question}
</h2>

            {q.options.map((option, i) => (
              <div className="option-card" key={i}>
                <label>
                  <input
                    type="radio"
                    name={`question-${currentQuestion}`}
                    checked={
                      answers[currentQuestion] === option
                    }
                    onChange={() =>
                      handleOptionChange(
                        currentQuestion,
                        option
                      )
                    }
                  />
                  {" "}
                  {option}
                </label>
              </div>
            ))}
          </div>

          <div className="button-group">
            <button
              disabled={currentQuestion === 0}
              onClick={() =>
                setCurrentQuestion(currentQuestion - 1)
              }
            >
              Previous
            </button>

            <button
              
              disabled={
                currentQuestion === questions.length - 1
              }
              onClick={() =>
                setCurrentQuestion(currentQuestion + 1)
              }
            >
              Next
            </button>

            <button
              
              onClick={handleSubmit}
            >
              Submit Test
            </button>
          </div>
        </>
      ) : (
        <>
          <h1>📊 Test Result</h1>

          <h2>
            Score: {score} / {questions.length}
          </h2>

          <h2>Percentage: {percentage}%</h2>

          <h3>Total Questions: {questions.length}</h3>

          <h3>
            Attempted Questions: {attemptedQuestions}
          </h3>

          <h3>Correct Answers: {score}</h3>

          <h3>Wrong Answers: {wrongAnswers}</h3>

          {percentage >= 80 && (
            <h2>🎉 Excellent Performance</h2>
          )}

          {percentage >= 60 && percentage < 80 && (
            <h2>👍 Good Performance</h2>
          )}

          {percentage < 60 && (
            <h2>📚 Needs Improvement</h2>
          )}

          <button
            onClick={() => window.location.reload()}
          >
            Restart Test
          </button>

          <hr />

          <h2>Answer Review</h2>

          {questions.map((q, index) => (
            <div key={q._id || index} className="result-card">
              <p>
                <strong>
                  {index + 1}. {q.question}
                </strong>
              </p>

              <p>
                Your Answer:{" "}
                {answers[index] || "Not Attempted"}
              </p>

              <p>
                Correct Answer: {q.answer}
              </p>
            </div>
          ))}
        </>
            )}
                  

    </div>
    

  </div>

</>

);
}

export default Aptitude;