import { Link } from "react-router-dom";

export default function JobCard({ job, children }) {
  return (
    <div className="card">
      <div className="row">
        <h3>{job.title}</h3>
        <span className={`badge ${job.status}`}>{job.status}</span>
      </div>
      <p className="tag">{job.company.name}</p>
      <p>📍 {job.location} &nbsp; 💰 ₹{Number(job.salary).toLocaleString("en-IN")}/yr</p>
      <div className="chips">
        {job.requiredSkills.split(",").map((s) => <span key={s} className="chip">{s.trim()}</span>)}
      </div>
      <div className="actions">
        <Link className="btn" to={`/jobs/${job.id}`}>View Details</Link>
        {children}
      </div>
    </div>
  );
}
