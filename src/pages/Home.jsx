import "./Home.css";
import SectionCard from "../components/SectionCard";

function Home() {
  return (
    <div className="home-container">

      {/* 🔷 Intro Section */}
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
          <div>
            <h3>100+</h3>
            <p>Questions</p>
          </div>
          <div>
            <h3>3</h3>
            <p>Core Topics</p>
          </div>
          <div>
            <h3>∞</h3>
            <p>Practice</p>
          </div>
        </div>
      </div>

      {/* 🔷 Quiz Section */}
      <SectionCard
        title="Quiz Section Overview"
        desc="Test your knowledge with structured quizzes designed to simulate real interview scenarios. Get instant feedback and improve your weak areas."
        route="/quiz"
      />

      {/* 🔷 Practice Section */}
      <SectionCard
        title="Practice Questions Overview"
        desc="Explore a curated collection of questions across React, JavaScript, and Algorithms. Strengthen your concepts through consistent practice."
        route="/practice"
      />

      {/* 🔷 Flashcards Section */}
      <SectionCard
        title="Flashcards Section Overview"
        desc="Revise key concepts quickly with easy-to-use flashcards. Perfect for last-minute preparation and quick refresh sessions."
        route="/flashcards"
      />

      {/* 🔷 Newsletter */}
      <div className="newsletter">
        <h2>Stay Updated</h2>
        <p>
          Get the latest questions, quizzes, and preparation tips delivered
          straight to your inbox.
        </p>

        <div className="newsletter-box">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </div>
      {/* 🔷 Contact Section */}
<div className="contact">
  <h2>Contact Us</h2>
  <p>
    Have questions or suggestions? Feel free to reach out.
  </p>

  <div className="contact-box">
    <input type="text" placeholder="Your Name" />
    <input type="email" placeholder="Your Email" />
    <textarea placeholder="Your Message"></textarea>

    <button>Send Message</button>
  </div>
</div>

    </div>
  );
}

export default Home;