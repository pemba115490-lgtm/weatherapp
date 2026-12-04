import { NavLink } from "react-router-dom";
import { useWeather } from "../context/WeatherContext.jsx";

export function Navbar() {
  const { theme, toggleTheme, unit, setUnit } = useWeather();

  return (
    <header className="topbar">
      <NavLink className="brand" to="/" aria-label="Nepal Weather home">
        <span className="brand-mark" aria-hidden="true">☼</span>
        <span>nepal<span className="brand-light">weather</span></span>
      </NavLink>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <div className="header-controls">
        <div className="unit-toggle" role="group" aria-label="Temperature unit">
          <button type="button" className={unit === "C" ? "selected" : ""} onClick={() => setUnit("C")} aria-pressed={unit === "C"}>°C</button>
          <button type="button" className={unit === "F" ? "selected" : ""} onClick={() => setUnit("F")} aria-pressed={unit === "F"}>°F</button>
        </div>
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
          <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
          <span className="theme-label">{theme === "light" ? "Dark mode" : "Light mode"}</span>
        </button>
      </div>
    </header>
  );
}
