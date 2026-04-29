import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="nav-bar">
    <nav className="navbar">
      <h2 className="logo">PrepMaster</h2>

      <div className="nav-links">
        <NavLink to="/" className="link" >
          Home
        </NavLink>

        <NavLink to="/quiz" className="link">
          Quiz
        </NavLink>

        <NavLink to="/practice" className="link">
          Practice
        </NavLink>

        <NavLink to="/flashcards" className="link">
          Flashcards
        </NavLink>

      
      </div>
    </nav>
    </div>
  );
}

export default Navbar;