import { useState } from "react";
import { flashcards as allCards } from "../data/flashcards";
import { concepts } from "../data/concepts";
import "./Flashcards.css";

function Flashcard() {
  const [step, setStep] = useState("setup");
  const [category, setCategory] = useState("React");
  const [count, setCount] = useState(5);
const [selectedConcept, setSelectedConcept] = useState(null);
  const [cards, setCards] = useState([]);
  const [current, setCurrent] = useState(0);

  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [unknown, setUnknown] = useState(0);

  const startFlashcards = () => {
    const filtered = allCards.filter(
      (c) => c.category.toLowerCase() === category.toLowerCase()
    );

    if (filtered.length === 0) {
      alert("No flashcards available");
      return;
    }

    const shuffled = [...filtered].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(count, filtered.length));

    setCards(selected);
    setCurrent(0);
    setFlipped(false);
    setKnown(0);
    setUnknown(0);

    setStep("flash");
  };

  const handleMark = (type) => {
    if (!flipped) return;

    if (type === "known") setKnown((p) => p + 1);
    else setUnknown((p) => p + 1);

    if (current + 1 < cards.length) {
      setCurrent((p) => p + 1);
      setFlipped(false);
    } else {
      setStep("result");
    }
  };

  if (step === "setup") {
    return (
      <div className="flash-container">
        <h1>Flashcards</h1>
        <p className="subtitle">
          Flip cards, test memory, and revise concepts quickly
        </p>
        <div className="guide-box">
        <h3>How it works</h3>
        <ul>
          <li>Click on the card to reveal the answer</li>
          <li>Then mark whether you knew it or not</li>
          <li>Track your progress and improve</li>
        </ul>
      </div>
        <div className="setup-box">
          <p className="label">Choose Topic</p>

          <div className="topic-options">
            {["React", "JavaScript", "Algorithms"].map((t) => (
              <div
                key={t}
                className={`topic-card ${category === t ? "active" : ""}`}
                onClick={() => setCategory(t)}
              >
                {t}
              </div>
            ))}
          </div>

          <p className="label">Number of Cards</p>

          <input
            type="number"
            min="1"
            max="30"
            value={count}
            onChange={(e) => {
              let val = Number(e.target.value);
              if (val > 15) val = 15;
              if (val < 1) val = 1;
              setCount(val);
            }}
            className="custom-input"
          />

          <button className="start-btn" onClick={startFlashcards}>
            Start
          </button>
        </div>
      </div>
    );
  }

  if (step === "flash") {
    const card = cards[current];
    const progress = ((current + 1) / cards.length) * 100;

    return (
      <div className="flash-container">
        <h2>
          Card {current + 1} / {cards.length}
        </h2>

        <div className="progress-bar">
          <div className="progress" style={{ width: `${progress}%` }}></div>
        </div>

        <div
          className={`flash-card ${flipped ? "flipped" : ""}`}
          onClick={() => setFlipped(!flipped)}
        >
          <div className="card-inner">
            <div className="card-front">{card.question}</div>
            <div className="card-back">{card.answer}</div>
          </div>
        </div>

        <div className="controls">
          <button onClick={() => handleMark("known")}>Knew</button>
          <button onClick={() => handleMark("unknown")}>
            Didn't Know
          </button>
        </div>
      </div>
    );
  }

  const total = cards.length;
  const percentage = Math.round((known / total) * 100);

  return (
    <div className="flash-container">
      <div className="result-card">
        <h1>Result</h1>

        <p><strong>Knew:</strong> {known}</p>
        <p><strong>Didn't Know:</strong> {unknown}</p>
        <p><strong>Total:</strong> {total}</p>

        <p className="performance">
          {percentage < 40
            ? "Needs revision"
            : percentage < 70
            ? "Moderate understanding"
            : "Strong understanding"}
        </p>

        <button className="start-btn" onClick={() => setStep("setup")}>
          Restart
        </button>
      </div>

      <div className="concepts-section">
        <h2>Important Concepts</h2>

        <div className="concepts-grid">
          {concepts.map((item, i) => (
            <div key={i} className="concept-card">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>

              <pre>
                <code>{item.code}</code>
              </pre>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Flashcard;