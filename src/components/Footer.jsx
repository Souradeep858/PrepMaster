import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-section">
          <h2 className="footer-logo">PrepMaster</h2>
          <p>
            Your all-in-one platform to prepare for technical interviews.
            Practice, test, and revise — all in one place.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Quiz</li>
            <li>Practice</li>
            <li>Flashcards</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Resources</h3>
          <ul>
            <li>About</li>
            <li>Contact</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 PrepMaster. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;