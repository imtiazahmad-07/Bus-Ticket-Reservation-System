import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h2>Sada Bahar</h2>

          <p>
            Your trusted bus ticket reservation platform.
            Travel comfortably, safely, and conveniently.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>

          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/search">Search Buses</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3>Contact</h3>

          <div className="footer-contact">
            <p>Phone: +92 XXX XXXXXXX</p>
            <p>Email: info@sadabahar.com</p>
            <p>Pakistan</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Sada Bahar Bus Service.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;