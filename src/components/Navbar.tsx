import { NavLink } from "react-router-dom";

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-links">
        <NavLink to="/tambah" className={({ isActive }) => `navbar-link ${isActive ? "active" : ""}`}>
          Tambah Menu
        </NavLink>
        <NavLink to="/" className={({ isActive }) => `navbar-link ${isActive ? "active" : ""}`} end>
          List Menu
        </NavLink>
      </div>
    </nav>
  );
}
