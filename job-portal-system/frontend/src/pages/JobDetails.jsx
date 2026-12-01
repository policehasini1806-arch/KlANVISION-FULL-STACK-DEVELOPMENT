import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getJob, getUser, applyForJob, errMsg } from "../services/api";

export default function JobDetails() {
  const { id } = useParams();
  const u = getUser();
  const [job, setJob] = useState(null);
  const [note, setNote] = useState("");
  const [file, setFile] = useState(null);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => { getJob(id).then((r) => setJob(r.data)).catch((e) => setErr(errMsg(e))); }, [id]);

  const pick = (e) => {
    const f = e.target.files[0];
    setErr("");
    if (!f) return setFile(null);
    if (!/\.(pdf|doc|docx)$/i.test(f.name)) { setErr("Resume must be PDF, DOC or DOCX"); e.target.value = ""; return setFile(null); }
    if (f.size > 5 * 1024 * 1024) { setErr("Resume must be 5 MB or smaller"); e.target.value = ""; return setFile(null); }
    setFile(f);
  };

  const apply = async (e) => {
    e.preventDefault(); setErr("");
    if (!file) return setErr("Please attach your resume");
    const fd = new FormData();
    fd.append("jobId", job.id);
    fd.append("candidateId", u.profileId);
    fd.append("coverNote", note);
    fd.append("resume", file);
    try { await applyForJob(fd); setDone(true); } catch (e) { setErr(errMsg(e)); }
  };

  if (!job) return err ? <p className="error">{err}</p> : <p>Loading...</p>;

  return (
    <>
      <Link to="/jobs">← Back to jobs</Link>
      <div className="card">
        <div className="row"><h2>{job.title}</h2><span className={`badge ${job.status}`}>{job.status}</span></div>
        <p className="tag">{job.company.name} · {job.company.industry}</p>
        <p>📍 {job.location} &nbsp; 💰 ₹{Number(job.salary).toLocaleString("en-IN")}/yr &nbsp; 🗓 Posted {job.postedDate}</p>
        <h4>Required skills</h4>
        <div className="chips">{job.requiredSkills.split(",").map((s) => <span key={s} className="chip">{s.trim()}</span>)}</div>
        <h4>Description</h4>
        <p style={{ whiteSpace: "pre-wrap" }}>{job.description}</p>
        <p><small>Company: {job.company.email} · {job.company.location}</small></p>
      </div>

      {u?.role === "CANDIDATE" && job.status === "OPEN" && !done && (
        <form className="card" onSubmit={apply}>
          <h3>Apply for this job</h3>
          {err && <p className="error">{err}</p>}
          <label>Resume (PDF / DOC / DOCX, max 5 MB)</label>
          <input type="file" accept=".pdf,.doc,.docx" onChange={pick} />
          <label>Cover note (optional)</label>
          <textarea rows="3" maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} />
          <button className="btn">Submit Application</button>
        </form>
      )}
      {done && <p className="success">✅ Application submitted! Track it in <Link to="/my-applications">My Applications</Link>.</p>}
      {!u && <p><Link to="/login">Login</Link> as a candidate to apply.</p>}
      {u?.role === "CANDIDATE" && job.status !== "OPEN" && <p className="error">This job is closed.</p>}
    </>
  );
}
