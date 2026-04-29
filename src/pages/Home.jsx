import { useState } from "react";
import "./Home.css";
import SectionCard from "../components/SectionCard";

function Home() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const [contact, setContact] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const handleSubscribe = () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    setSubscribed(true);
    setEmail("");
  };

  const handleContactSubmit = () => {
    const { name, email, message } = contact;

    if (!name || !email || !message) {
      alert("Please fill all fields");
      return;
    }

    setSent(true);

    setContact({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="home-container">

      <div className="intro-card">
        <h1>What is PrepMaster?</h1>
        <p>
          PrepMaster is your all-in-one platform to prepare for technical interviews.
          Whether you're a beginner or aiming to master advanced concepts,
          we provide structured learning in a simple and effective way.
        </p>
        <p>
          Practice real-world questions, take timed quizzes, and revise important
          concepts using flashcards — everything designed to boost your confidence.
        </p>

        <div className="intro-stats">
          <div><h3>100+</h3><p>Questions</p></div>
          <div><h3>3</h3><p>Core Topics</p></div>
          <div><h3>∞</h3><p>Practice</p></div>
        </div>
      </div>

      <SectionCard
        title="Quiz Section Overview"
        desc="Test your knowledge with structured quizzes designed to simulate real interview scenarios."
        route="/quiz"
      />

      <SectionCard
        title="Practice Questions Overview"
        desc="Explore curated questions across React, JavaScript, and Algorithms."
        route="/practice"
      />

      <SectionCard
        title="Flashcards Section Overview"
        desc="Revise key concepts quickly with flashcards."
        route="/flashcards"
      />

      <div className="newsletter">
        <h2>Stay Updated</h2>
        <p>Get latest questions and tips directly to your inbox.</p>

        <div className="newsletter-box">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button onClick={handleSubscribe}>Subscribe</button>
        </div>

        {subscribed && (
          <p className="success-msg">Subscribed successfully!</p>
        )}
      </div>

      <div className="contact">
        <h2>Contact Us</h2>
        <p>Have questions or suggestions? Reach out.</p>

        <div className="contact-box">
          <input
            type="text"
            placeholder="Your Name"
            value={contact.name}
            onChange={(e) =>
              setContact({ ...contact, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Your Email"
            value={contact.email}
            onChange={(e) =>
              setContact({ ...contact, email: e.target.value })
            }
          />

          <textarea
            placeholder="Your Message"
            value={contact.message}
            onChange={(e) =>
              setContact({ ...contact, message: e.target.value })
            }
          ></textarea>

          <button onClick={handleContactSubmit}>Send Message</button>
        </div>

        {sent && (
          <p className="success-msg"> Message sent successfully!</p>
        )}
      </div>
    </div>
  );
}

export default Home;