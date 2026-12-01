import { NavLink } from "react-router-dom";
import { getUser } from "../services/api";

const menus = {
  ADMIN: [["/admin", "Dashboard"], ["/manage-doctors", "Manage Doctors"], ["/search", "Search Doctors"], ["/history", "Appointment History"]],
  DOCTOR: [["/doctor", "My Appointments"], ["/history", "History"]],
  PATIENT: [["/patient", "Dashboard"], ["/search", "Search Doctors"], ["/book", "Book Appointment"], ["/history", "History"]],
};

export default function Sidebar() {
  const u = getUser();
  return (
    <nav className="sidebar">
      {menus[u.role].map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
    </nav>
  );
}
