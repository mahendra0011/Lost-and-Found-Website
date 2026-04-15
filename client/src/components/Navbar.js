import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-inner container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🔍</span>
          <span className="logo-text">Lost<span className="amp">&</span>Found</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>Browse</Link>
          {user && (
            <>
              <Link to="/post" className={`nav-link ${isActive("/post") ? "active" : ""}`}>+ Post Item</Link>
              <Link to="/my-items" className={`nav-link ${isActive("/my-items") ? "active" : ""}`}>My Posts</Link>
            </>
          )}
        </div>

        <div className="nav-actions">
          {user ? (
            <>
              <span className="nav-user">👤 {user.name}</span>
              <button onClick={handleLogout} className="btn btn-ghost nav-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost nav-btn">Login</Link>
              <Link to="/register" className="btn btn-primary nav-btn">Register</Link>
            </>
          )}
        </div>

        <button 
          className="mobile-menu-btn" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu container">
          <Link 
            to="/" 
            className={`nav-link ${isActive("/") ? "active" : ""}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Browse
          </Link>
          {user ? (
            <>
              <Link 
                to="/post" 
                className={`nav-link ${isActive("/post") ? "active" : ""}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                + Post Item
              </Link>
              <Link 
                to="/my-items" 
                className={`nav-link ${isActive("/my-items") ? "active" : ""}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                My Posts
              </Link>
              <button onClick={handleLogout} className="btn btn-ghost">Logout</button>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className="btn btn-ghost"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="btn btn-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
