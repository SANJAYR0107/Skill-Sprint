import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const token = localStorage.getItem("token");

  return (
    <nav className="navbar">
      <h3 className="logo">SkillSprint</h3>

      <div className="nav-links">
        {!token && <Link to="/login">Login</Link>}
        {!token && <Link to="/register">Register</Link>}

        {token && <Link to="/dashboard">Dashboard</Link>}
      </div>
    </nav>
  );
}
