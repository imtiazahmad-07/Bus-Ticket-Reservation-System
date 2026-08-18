import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="logo">
          <span className="logo-mark">SB</span>

          <span className="logo-text">
            Sada Bahar
            <small>Bus Service</small>
          </span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/search">Search Buses</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login" className="login-button">
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;