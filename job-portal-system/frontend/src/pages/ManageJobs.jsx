import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, getCompanyJobs, setJobStatus, deleteJob, errMsg } from "../services/api";
import JobCard from "../components/JobCard";

export default function ManageJobs() {
  const u = getUser();
  const nav = useNavigate();
  const [jobs, setJobs] = useState([]);
  const load = () => getCompanyJobs(u.profileId).then((r) => setJobs(r.data));
  useEffect(() => { load(); }, []);

  const act = async (fn) => { try { await fn(); load(); } catch (e) { alert(errMsg(e)); } };
  const remove = (id) => confirm("Delete this job and all its applications?") && act(() => deleteJob(id));

  return (
    <>
      <h2>Manage Jobs</h2>
      <div className="grid">
        {jobs.map((j) => (
          <JobCard key={j.id} job={j}>
            <button className="btn" onClick={() => nav(`/post-job?edit=${j.id}`)}>Edit</button>
            <button className="btn grey" onClick={() => act(() => setJobStatus(j.id, j.status === "OPEN" ? "CLOSED" : "OPEN"))}>
              {j.status === "OPEN" ? "Close" : "Reopen"}
            </button>
            <button className="btn danger" onClick={() => remove(j.id)}>Delete</button>
          </JobCard>
        ))}
        {!jobs.length && <p>You haven't posted any jobs yet.</p>}
      </div>
    </>
  );
}
