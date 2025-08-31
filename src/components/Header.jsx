import { Link, useLocation } from "react-router-dom";
import { useWeather } from "../contexts/WeatherContext";
import "../styles/components/Header.css";

const Header = () => {
  const { theme, toggleTheme } = useWeather();
  const location = useLocation();

  return (
    <header className={`header ${theme}`}>
      <div className="container">
        <Link to="/" className="logo">
          <span className="logo-icon">⛅</span>WeatherApp
        </Link>
        <nav className="nav">
          <Link
            to="/"
            className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
          >
            Home
          </Link>
          <Link
            to="/favorites"
            className={`nav-link ${
              location.pathname === "/favorites" ? "active" : ""
            }`}
          >
            Favorites
          </Link>

          
        </nav>

        <div className="header-actions">
          <button
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
