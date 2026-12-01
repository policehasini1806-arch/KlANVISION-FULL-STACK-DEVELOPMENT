import { Link, NavLink, useNavigate } from "react-router-dom";
import { getUser, logout } from "../services/api";

const menus = {
  CUSTOMER: [["/", "Home"], ["/products", "Products"], ["/cart", "Cart"], ["/orders", "My Orders"]],
  ADMIN: [["/admin", "Dashboard"], ["/admin/products", "Products"], ["/admin/orders", "Orders"]],
};

export default function Navbar() {
  const u = getUser();
  const nav = useNavigate();
  const links = u ? menus[u.role] : [["/", "Home"], ["/products", "Products"]];
  return (
    <header className="navbar">
      <Link to="/" className="brand">🛒 ShopEasy</Link>
      <nav className="links">
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>)}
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
