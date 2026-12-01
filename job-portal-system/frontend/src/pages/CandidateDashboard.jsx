import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUser, getCandidate, getCandidateApplications, STATUSES } from "../services/api";
import ApplicationCard from "../components/ApplicationCard";

export default function CandidateDashboard() {
  const u = getUser();
  const [me, setMe] = useState(null);
  const [apps, setApps] = useState([]);
  useEffect(() => {
    getCandidate(u.profileId).then((r) => setMe(r.data));
    getCandidateApplications(u.profileId).then((r) => setApps(r.data));
  }, []);

  return (
    <>
      <h2>Welcome, {u.name}</h2>
      {me && (
        <div className="card">
          <p><b>Skills:</b> {me.skills}</p>
          <p><b>Education:</b> {me.education} · <b>Experience:</b> {me.experience} yrs</p>
          <p><b>Contact:</b> {me.email} · {me.phone}</p>
        </div>
      )}
      <div className="stats">
        <div className="stat"><b>{apps.length}</b>Total</div>
        {STATUSES.map((s) => <div className="stat" key={s}><b>{apps.filter((a) => a.status === s).length}</b>{s}</div>)}
      </div>
      <Link className="btn" to="/jobs">Browse Jobs</Link>
      <h3>Recent Applications</h3>
      <div className="grid">
        {apps.slice(0, 3).map((a) => <ApplicationCard key={a.id} a={a} />)}
        {!apps.length && <p>You haven't applied to any jobs yet.</p>}
      </div>
    </>
  );
}
