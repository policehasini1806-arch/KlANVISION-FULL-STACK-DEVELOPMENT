import { Navigate, Route, Routes } from "react-router-dom";
import { getUser } from "./services/api";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard";
import ManageDoctors from "./pages/ManageDoctors";
import SearchDoctors from "./pages/SearchDoctors";
import BookAppointment from "./pages/BookAppointment";
import AppointmentHistory from "./pages/AppointmentHistory";

const home = { ADMIN: "/admin", DOCTOR: "/doctor", PATIENT: "/patient" };

function Protected({ roles, children }) {
  const u = getUser();
  if (!u) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(u.role)) return <Navigate to={home[u.role]} replace />;
  return (
    <div className="layout">
      <Navbar />
      <div className="body"><Sidebar /><main className="content">{children}</main></div>
    </div>
  );
}

export default function App() {
  const u = getUser();
  return (
    <Routes>
      <Route path="/" element={<Navigate to={u ? home[u.role] : "/login"} replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/admin" element={<Protected roles={["ADMIN"]}><AdminDashboard /></Protected>} />
      <Route path="/doctor" element={<Protected roles={["DOCTOR"]}><DoctorDashboard /></Protected>} />
      <Route path="/patient" element={<Protected roles={["PATIENT"]}><PatientDashboard /></Protected>} />
      <Route path="/manage-doctors" element={<Protected roles={["ADMIN"]}><ManageDoctors /></Protected>} />
      <Route path="/search" element={<Protected roles={["ADMIN", "PATIENT"]}><SearchDoctors /></Protected>} />
      <Route path="/book" element={<Protected roles={["PATIENT"]}><BookAppointment /></Protected>} />
      <Route path="/history" element={<Protected><AppointmentHistory /></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
