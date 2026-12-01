import { useEffect, useState } from "react";
import { getCandidates, getCompanies, getAllJobs, addCompany, deleteCandidate, deleteCompany, deleteJob, errMsg } from "../services/api";
import JobCard from "../components/JobCard";

const empty = { name: "", email: "", location: "", industry: "", password: "" };

export default function AdminDashboard() {
  const [tab, setTab] = useState("companies");
  const [candidates, setCandidates] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [f, setF] = useState(empty);
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const load = async () => {
    const [c, co, j] = await Promise.all([getCandidates(), getCompanies(), getAllJobs()]);
    setCandidates(c.data); setCompanies(co.data); setJobs(j.data);
  };
  useEffect(() => { load(); }, []);

  const act = async (fn, msg) => {
    if (msg && !confirm(msg)) return;
    try { await fn(); load(); } catch (e) { alert(errMsg(e)); }
  };
  const submit = async (e) => {
    e.preventDefault(); setErr("");
    try { await addCompany(f); setF(empty); load(); } catch (e) { setErr(errMsg(e)); }
  };

  return (
    <>
      <h2>Admin Dashboard</h2>
      <div className="stats">
        <div className="stat"><b>{candidates.length}</b>Candidates</div>
        <div className="stat"><b>{companies.length}</b>Companies</div>
        <div className="stat"><b>{jobs.length}</b>Jobs</div>
      </div>
      <div className="tabs">
        {["companies", "candidates", "jobs"].map((t) => (
          <button key={t} className={`btn ${tab === t ? "" : "grey"}`} onClick={() => setTab(t)}>{t[0].toUpperCase() + t.slice(1)}</button>
        ))}
      </div>

      {tab === "companies" && (
        <>
          <form className="card formrow" onSubmit={submit}>
            {err && <p className="error">{err}</p>}
            <input placeholder="Company name" required value={f.name} onChange={set("name")} />
            <input type="email" placeholder="Email (login)" required value={f.email} onChange={set("email")} />
            <input placeholder="Location" required value={f.location} onChange={set("location")} />
            <input placeholder="Industry" required value={f.industry} onChange={set("industry")} />
            <input type="password" placeholder="Password (default company123)" value={f.password} onChange={set("password")} />
            <button className="btn">Add Company</button>
          </form>
          <div className="grid">
            {companies.map((c) => (
              <div className="card" key={c.id}>
                <h3>{c.name}</h3>
                <p className="tag">{c.industry}</p>
                <p>📍 {c.location}</p><p>✉️ {c.email}</p>
                <button className="btn danger" onClick={() => act(() => deleteCompany(c.id), "Delete company with all its jobs and applications?")}>Delete</button>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "candidates" && (
        <div className="grid">
          {candidates.map((c) => (
            <div className="card" key={c.id}>
              <h3>{c.name}</h3>
              <p>✉️ {c.email} · 📞 {c.phone}</p>
              <p><b>Skills:</b> {c.skills}</p>
              <p><b>Education:</b> {c.education} · {c.experience} yrs</p>
              <button className="btn danger" onClick={() => act(() => deleteCandidate(c.id), "Delete candidate and their applications?")}>Delete</button>
            </div>
          ))}
          {!candidates.length && <p>No candidates yet.</p>}
        </div>
      )}

      {tab === "jobs" && (
        <div className="grid">
          {jobs.map((j) => (
            <JobCard key={j.id} job={j}>
              <button className="btn danger" onClick={() => act(() => deleteJob(j.id), "Delete this job and its applications?")}>Delete</button>
            </JobCard>
          ))}
          {!jobs.length && <p>No jobs posted yet.</p>}
        </div>
      )}
    </>
  );
}
