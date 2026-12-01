import { Link, NavLink, useNavigate } from "react-router-dom";
import { getUser, logout } from "../services/api";

const menus = {
  CANDIDATE: [["/candidate", "Dashboard"], ["/jobs", "Find Jobs"], ["/my-applications", "My Applications"]],
  COMPANY: [["/company", "Dashboard"], ["/post-job", "Post Job"], ["/manage-jobs", "Manage Jobs"]],
  ADMIN: [["/admin", "Admin"], ["/jobs", "Jobs"]],
};

export default function Navbar() {
  const u = getUser();
  const nav = useNavigate();
  return (
    <header className="navbar">
      <Link to="/" className="brand">💼 JobPortal</Link>
      <nav className="links">
        {u ? menus[u.role].map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>) : <NavLink to="/jobs">Find Jobs</NavLink>}
      </nav>
      <div>
        {u ? (
          <>
            <span className="who">{u.name} <small>({u.role})</small></span>
            <button className="btn light" onClick={() => { logout(); nav("/login"); }}>Logout</button>
          </>
        ) : (
          <>
            <Link className="btn light" to="/login">Login</Link>
            <Link className="btn light" to="/register">Register</Link>
          </>
        )}
      </div>
    </header>
  );
}
