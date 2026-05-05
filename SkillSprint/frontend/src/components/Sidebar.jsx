import { NavLink, useNavigate } from "react-router-dom";
import axios from "../api/axios";
import "../styles/sidebar.css";

export default function Sidebar() {
  const navigate = useNavigate();
  const isAdmin = (() => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      return user?.role === "admin";
    } catch {
      return false;
    }
  })();

  const logout = async () => {
    try {
      await axios.post("/api/auth/logout");
    } catch {
      // Ignore logout errors.
    }
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("userProfile");
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <h2>SkillSprint</h2>

      <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>Dashboard</NavLink>
      <NavLink to="/profile" className={({ isActive }) => (isActive ? "active" : "")}>Profile</NavLink>
      <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>About</NavLink>
      <NavLink to="/support" className={({ isActive }) => (isActive ? "active" : "")}>Support</NavLink>
      <NavLink to="/submissions" className={({ isActive }) => (isActive ? "active" : "")}>Submissions</NavLink>
      <NavLink to="/mistakes" className={({ isActive }) => (isActive ? "active" : "")}>Mistakes Review</NavLink>
      <NavLink to="/mock-interview" className={({ isActive }) => (isActive ? "active" : "")}>Mock Interview</NavLink>
      <NavLink to="/courses" className={({ isActive }) => (isActive ? "active" : "")}>Courses</NavLink>
      {isAdmin && (
        <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : "")}>Admin</NavLink>
      )}

      <button className="logout" onClick={logout}>Logout</button>
    </aside>
  );
}






