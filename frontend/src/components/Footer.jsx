import { Link } from "react-router-dom";
import { Ticket } from "lucide-react";
import "../styles/Layout.css";

function Footer() {
  return (
    <footer className="evently-footer">
      <div className="footer-container">

        {/* Footer Logo and Description */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="logo-icon">
              <Ticket size={22} strokeWidth={2.5} />
            </span>
            <span>Evently</span>
          </Link>

          <p>Event Ticket Booking System</p>
        </div>

        {/* Footer Links */}
        <div className="footer-right">
          <nav className="footer-nav">
            <Link to="/events">Explore Events</Link>
            <Link to="/my-bookings">My Bookings</Link>
          </nav>

          <p className="copyright">
            © {new Date().getFullYear()} Evently
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;