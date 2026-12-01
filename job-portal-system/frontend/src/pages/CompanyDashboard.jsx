import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUser, getCompanyJobs, getCompanyApplications, updateApplicationStatus, errMsg } from "../services/api";
import ApplicationCard from "../components/ApplicationCard";

export default function CompanyDashboard() {
  const u = getUser();
  const [jobs, setJobs] = useState([]);
  const [apps, setApps] = useState([]);
  const [jobId, setJobId] = useState("ALL");

  const load = async () => {
    const [j, a] = await Promise.all([getCompanyJobs(u.profileId), getCompanyApplications(u.profileId)]);
    setJobs(j.data); setApps(a.data);
  };
  useEffect(() => { load(); }, []);

  const change = async (id, status) => {
    try { await updateApplicationStatus(id, status); load(); } catch (e) { alert(errMsg(e)); }
  };
  const shown = apps.filter((a) => jobId === "ALL" || String(a.job.id) === jobId);

  return (
    <>
      <h2>{u.name} — Dashboard</h2>
      <div className="stats">
        <div className="stat"><b>{jobs.filter((j) => j.status === "OPEN").length}</b>Open jobs</div>
        <div className="stat"><b>{jobs.filter((j) => j.status === "CLOSED").length}</b>Closed jobs</div>
        <div className="stat"><b>{apps.length}</b>Applications</div>
        <div className="stat"><b>{apps.filter((a) => a.status === "SHORTLISTED").length}</b>Shortlisted</div>
      </div>
      <Link className="btn" to="/post-job">+ Post a Job</Link>
      <h3>Applicants</h3>
      <select className="search" value={jobId} onChange={(e) => setJobId(e.target.value)}>
        <option value="ALL">All jobs</option>
        {jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}
      </select>
      <div className="grid">
        {shown.map((a) => <ApplicationCard key={a.id} a={a} mode="company" onStatusChange={change} />)}
        {!shown.length && <p>No applications yet.</p>}
      </div>
    </>
  );
}
