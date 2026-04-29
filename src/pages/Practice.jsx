import { useState, useEffect } from "react";
import { questions } from "../data/questions";
import "./Practice.css";

function Practice() {
  const [visibleAnswers, setVisibleAnswers] = useState({});
  const [bookmarks, setBookmarks] = useState([]);

  // Load bookmarks from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];
    setBookmarks(saved);
  }, []);

  // Save bookmarks
  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  const toggleAnswer = (id) => {
    setVisibleAnswers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleBookmark = (id) => {
    setBookmarks((prev) =>
      prev.includes(id)
        ? prev.filter((b) => b !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="practice-container">
      <h1 className="practice-title">Practice Questions</h1>

      <div className="grid">
        {questions.map((q) => (
          <div key={q.id} className="card">

            {/* ⭐ Bookmark */}
            <div
              className={`bookmark ${
                bookmarks.includes(q.id) ? "active" : ""
              }`}
              onClick={() => toggleBookmark(q.id)}
            >
              {bookmarks.includes(q.id) ? "★" : "☆"}
            </div>

            {/* Meta */}
            <p className="meta">
              <span className="category">{q.category}</span> |{" "}
              <span className="difficulty">{q.difficulty}</span>
            </p>

            <h3 className="question">{q.question}</h3>

            {visibleAnswers[q.id] && (
              <div className="answer-section">
                <p className="answer">{q.answer}</p>
                <p className="explanation">{q.explanation}</p>
              </div>
            )}

            <button
              className="btn"
              onClick={() => toggleAnswer(q.id)}
            >
              {visibleAnswers[q.id] ? "Hide Answer" : "Show Answer"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Practice;