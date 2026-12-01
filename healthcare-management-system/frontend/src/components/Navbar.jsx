import { useNavigate } from "react-router-dom";
import { getUser, logout } from "../services/api";

export default function Navbar() {
  const u = getUser();
  const nav = useNavigate();
  return (
    <header className="navbar">
      <h1>🏥 Smart Healthcare</h1>
      <div>
        <span className="who">{u?.name} <small>({u?.role})</small></span>
        <button className="btn light" onClick={() => { logout(); nav("/login"); }}>Logout</button>
      </div>
    </header>
  );
}
