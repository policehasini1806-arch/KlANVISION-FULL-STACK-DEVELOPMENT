import { useEffect, useState } from "react";
import { searchJobs } from "../services/api";
import SearchBar from "../components/SearchBar";
import JobCard from "../components/JobCard";

export default function JobListings() {
  const [jobs, setJobs] = useState([]);
  const run = (f = {}) => searchJobs(f).then((r) => setJobs(r.data));
  useEffect(() => { run(); }, []);

  return (
    <>
      <h2>Find Jobs</h2>
      <SearchBar onSearch={run} />
      <p>{jobs.length} open job(s)</p>
      <div className="grid">
        {jobs.map((j) => <JobCard key={j.id} job={j} />)}
        {!jobs.length && <p>No jobs match your search.</p>}
      </div>
    </>
  );
}
