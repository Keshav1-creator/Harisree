import "./Navbar.css";
import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Cleaned up inline styles so CSS can manage the 1.2x scaling */}
      <div className="logo-container">
        <img className="logo-img" src="/logo_png.png" alt="Logo" />
        <div className="logo-text">
          <h1 className="logo-heading">HARISREE</h1>
          <span className="logo-subtitle">Jeevan's Music Academy</span>
        </div>
      </div>
      <Link className="logo-shop-link" to="/products" aria-label="Visit the Harisree music shop">
        Harisree Musicals <span aria-hidden="true">↗</span>
      </Link>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/courses">Courses</Link></li>
        <li><Link to="/faculty">Faculty</Link></li>
        <li><Link to="/events">Events</Link></li>
        <li><Link to="/admissions">Admissions</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}

export default Navbar;
