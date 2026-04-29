import { useState } from "react";
import { quizQuestions as allQuestions } from "../data/quizQuestions";
import { codingQuestions } from "../data/codingQuestions";
import "./Quiz.css";

function Quiz() {
  const [step, setStep] = useState("setup");
  const [category, setCategory] = useState("React");
  const [count, setCount] = useState(5);
  const [customMode, setCustomMode] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const [isCodingQuiz, setIsCodingQuiz] = useState(false);

  const [quizQuestions, setQuizQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  // 🎯 Start Quiz
  const startQuiz = () => {
    const source = isCodingQuiz ? codingQuestions : allQuestions;

    const filtered = source.filter(
      (q) => q.category.toLowerCase() === category.toLowerCase()
    );

    if (filtered.length === 0) {
      alert("No questions available");
      return;
    }

    const shuffled = [...filtered].sort(() => 0.5 - Math.random());
    const limit = isCodingQuiz ? 15 : filtered.length;
    const selectedQ = shuffled.slice(0, Math.min(count, limit));

    setQuizQuestions(selectedQ);
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setShowFeedback(false);

    setStep("quiz");
  };

  const handleAnswer = (option) => {
    if (selected) return;

    setSelected(option);
    setShowFeedback(true);

    if (option === quizQuestions[current].answer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelected(null);
    setShowFeedback(false);

    if (current + 1 < quizQuestions.length) {
      setCurrent((prev) => prev + 1);
    } else {
      setStep("result");
    }
  };

  // ---------------- SETUP ----------------
  if (step === "setup") {
    return (
      <div className="quiz-container">
        <h1 className="title">Start Quiz</h1>
        <p className="subtitle">Choose your topic and begin practice</p>

        <div className="setup-box">

          <div className="section">
            <p className="label">Choose Topic</p>

            <div className="topic-options">
              {(isCodingQuiz
                ? ["React", "JavaScript"]
                : ["React", "JavaScript", "Algorithms"]
              ).map((item) => (
                <div
                  key={item}
                  className={`topic-card ${
                    category === item ? "active" : ""
                  }`}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="section">
            <p className="label">Number of Questions</p>

            <div className="count-options">
              {[5, 7, 10].map((num) => (
                <button
                  key={num}
                  className={`count-btn ${
                    count === num && !customMode ? "active" : ""
                  }`}
                  onClick={() => {
                    setCount(num);
                    setCustomMode(false);
                  }}
                >
                  {num}
                </button>
              ))}

              <button
                className={`count-btn ${customMode ? "active" : ""}`}
                onClick={() => setCustomMode(true)}
              >
                Custom
              </button>
            </div>

            {customMode && (
              <input
                type="number"
                min="1"
                max={isCodingQuiz ? "15" : "30"}
                value={count}
                onChange={(e) => {
                  let val = Number(e.target.value);
                  if (isCodingQuiz && val > 15) val = 15;
                  if (!isCodingQuiz && val > 30) val = 30;
                  if (val < 1) val = 1;
                  setCount(val);
                }}
                className="custom-input"
              />
            )}
          </div>

          <button className="start-btn" onClick={startQuiz}>
            Start {isCodingQuiz ? "Coding" : ""} Quiz
          </button>
        </div>

        {/* 🔥 Coding Section */}
        <div className="coding-section">
          <h2>Want to test your coding skills?</h2>
          <p>Practice output-based and concept-driven coding questions.</p>

          <button
            className="coding-start-btn"
            onClick={() => {
              setIsCodingQuiz(true);
            }}
          >
            Start Coding Quiz
          </button>
        </div>
      </div>
    );
  }

  // ---------------- QUIZ ----------------
  if (step === "quiz") {
    const q = quizQuestions[current];
    if (!q) return <p>Loading...</p>;

    const progress = ((current + 1) / quizQuestions.length) * 100;

    return (
      <div className="quiz-container">
        <h2>
          Question {current + 1} / {quizQuestions.length}
        </h2>

        <div className="progress-bar">
          <div className="progress" style={{ width: `${progress}%` }}></div>
        </div>

        <div className={isCodingQuiz ? "coding-card" : "quiz-card"}>
          <h3>{q.question}</h3>

          {isCodingQuiz && q.code && (
            <pre className="code-block">
              <code>{q.code}</code>
            </pre>
          )}

          <div className={isCodingQuiz ? "coding-options" : "options"}>
            {q.options.map((opt, i) => (
              <div
                key={i}
                className={`option-card ${
                  selected === opt
                    ? opt === q.answer
                      ? "correct"
                      : "wrong"
                    : ""
                }`}
                onClick={() => handleAnswer(opt)}
              >
                {opt}
              </div>
            ))}
          </div>

          {showFeedback && (
            <p className="feedback">
              {selected === q.answer
                ? "Correct answer"
                : `Wrong answer. Correct: ${q.answer}`}
            </p>
          )}

          {showFeedback && (
            <button className="next-btn" onClick={handleNext}>
              Next
            </button>
          )}
        </div>
      </div>
    );
  }

  // ---------------- RESULT ----------------
  const percentage = Math.round((score / quizQuestions.length) * 100);

  let performanceText = "";
  if (percentage < 40) {
    performanceText = isCodingQuiz
      ? "Did not know well (requires practice)"
      : "Did not know well";
  } else if (percentage < 70) {
    performanceText = isCodingQuiz
      ? "Somewhat knew (more practice will make you better)"
      : "Somewhat knew";
  } else {
    performanceText = "Knew well";
  }

  return (
    <div className="quiz-container">
      <div className="result-card">
        <h1 className="result-title">Quiz Result</h1>

        <h2 className="score">
          {score} / {quizQuestions.length}
        </h2>

        <p className="percentage">{percentage}%</p>

        <p className="performance">
          <strong>{performanceText}</strong>
        </p>

        <div className="result-breakdown">
          <p><strong>Correct:</strong> {score}</p>
          <p><strong>Wrong:</strong> {quizQuestions.length - score}</p>
          <p><strong>Total:</strong> {quizQuestions.length}</p>
        </div>

        <div className="result-buttons">
          <button
            className="start-btn"
            onClick={() => setStep("quiz")}
          >
            Retry Same Quiz
          </button>

          <button
            className="secondary-btn"
            onClick={() => {
              setStep("setup");
              setIsCodingQuiz(false);
            }}
          >
            Choose New Quiz
          </button>
        </div>
      </div>
    </div>
  );
}

export default Quiz;