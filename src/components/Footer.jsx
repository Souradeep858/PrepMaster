import { Link } from "react-router-dom";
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

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/quiz">Quiz</Link></li>
            <li><Link to="/practice">Practice</Link></li>
            <li><Link to="/flashcards">Flashcards</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="footer-section">
          <h3>Resources</h3>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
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