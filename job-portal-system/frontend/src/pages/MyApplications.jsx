import { useEffect, useState } from "react";
import { getUser, getCandidateApplications, STATUSES } from "../services/api";
import ApplicationCard from "../components/ApplicationCard";

export default function MyApplications() {
  const u = getUser();
  const [apps, setApps] = useState([]);
  const [filter, setFilter] = useState("ALL");
  useEffect(() => { getCandidateApplications(u.profileId).then((r) => setApps(r.data)); }, []);
  const shown = apps.filter((a) => filter === "ALL" || a.status === filter);

  return (
    <>
      <h2>My Applications</h2>
      <select className="search" value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="ALL">All statuses</option>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <div className="grid">
        {shown.map((a) => <ApplicationCard key={a.id} a={a} />)}
        {!shown.length && <p>No applications found.</p>}
      </div>
    </>
  );
}
