import { Navigate, Route, Routes } from "react-router-dom";
import { getUser, homeFor } from "./services/api";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import CandidateRegister from "./pages/CandidateRegister";
import CandidateDashboard from "./pages/CandidateDashboard";
import CompanyDashboard from "./pages/CompanyDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import JobListings from "./pages/JobListings";
import JobDetails from "./pages/JobDetails";
import PostJob from "./pages/PostJob";
import MyApplications from "./pages/MyApplications";
import ManageJobs from "./pages/ManageJobs";

function Page({ roles, children }) {
  const u = getUser();
  if (roles) {
    if (!u) return <Navigate to="/login" replace />;
    if (!roles.includes(u.role)) return <Navigate to={homeFor(u.role)} replace />;
  }
  return (<><Navbar /><main className="content">{children}</main></>);
}

export default function App() {
  const u = getUser();
  return (
    <Routes>
      <Route path="/" element={<Navigate to={u ? homeFor(u.role) : "/jobs"} replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<CandidateRegister />} />
      <Route path="/jobs" element={<Page><JobListings /></Page>} />
      <Route path="/jobs/:id" element={<Page><JobDetails /></Page>} />
      <Route path="/candidate" element={<Page roles={["CANDIDATE"]}><CandidateDashboard /></Page>} />
      <Route path="/my-applications" element={<Page roles={["CANDIDATE"]}><MyApplications /></Page>} />
      <Route path="/company" element={<Page roles={["COMPANY"]}><CompanyDashboard /></Page>} />
      <Route path="/post-job" element={<Page roles={["COMPANY"]}><PostJob /></Page>} />
      <Route path="/manage-jobs" element={<Page roles={["COMPANY"]}><ManageJobs /></Page>} />
      <Route path="/admin" element={<Page roles={["ADMIN"]}><AdminDashboard /></Page>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
