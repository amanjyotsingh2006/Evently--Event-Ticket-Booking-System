import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Ticket, Menu, X } from "lucide-react";
import "../styles/Layout.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling while the drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "Explore Events", path: "/events" },
    { name: "My Bookings", path: "/my-bookings" },
  ];

  return (
    <>
      <header className="evently-header">
        <div className="header-container">

          {/* Logo */}
          <Link to="/home" className="header-logo">
            <span className="logo-icon">
              <Ticket size={22} strokeWidth={2.5} />
            </span>
            <span>Evently</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="desktop-auth">
            <Link to="/login" className="login-link">
              Login
            </Link>

            <Link to="/register" className="register-button">
              Register
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="hamburger-button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`mobile-overlay ${menuOpen ? "show" : ""}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile Drawer */}
      <aside className={`mobile-drawer ${menuOpen ? "open" : ""}`}>

        <div className="drawer-header">
          <h2>Menu</h2>

          <button
            className="drawer-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={24} />
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className="mobile-nav">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Authentication */}
        <div className="mobile-auth">
          <Link
            to="/login"
            className="mobile-login-button"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>

          <Link
            to="/register"
            className="mobile-register-button"
            onClick={() => setMenuOpen(false)}
          >
            Register
          </Link>
        </div>
      </aside>
    </>
  );
}

export default Header;