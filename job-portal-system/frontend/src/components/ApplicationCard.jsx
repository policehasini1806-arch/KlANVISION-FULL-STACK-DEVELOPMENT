import { STATUSES, resumeUrl } from "../services/api";

// mode="candidate": shows job info. mode="company": shows candidate info + status dropdown.
export default function ApplicationCard({ a, mode = "candidate", onStatusChange }) {
  return (
    <div className="card">
      <div className="row">
        <h3>{a.job.title}</h3>
        <span className={`badge ${a.status}`}>{a.status}</span>
      </div>
      {mode === "candidate" ? (
        <p className="tag">{a.job.company.name} · {a.job.location}</p>
      ) : (
        <>
          <p className="tag">{a.candidate.name} · {a.candidate.experience} yrs</p>
          <p>✉️ {a.candidate.email} · 📞 {a.candidate.phone}</p>
          <p><b>Skills:</b> {a.candidate.skills}</p>
          <p><b>Education:</b> {a.candidate.education}</p>
        </>
      )}
      <p><small>Applied on {a.appliedDate}</small></p>
      {a.coverNote && <p><b>Note:</b> {a.coverNote}</p>}
      <div className="actions">
        <a className="btn grey" href={resumeUrl(a.id)} target="_blank" rel="noreferrer">⬇ Resume</a>
        {mode === "company" && (
          <select value={a.status} onChange={(e) => onStatusChange(a.id, e.target.value)}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        )}
      </div>
    </div>
  );
}
