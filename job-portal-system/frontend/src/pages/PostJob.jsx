import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getUser, getJob, createJob, updateJob, errMsg } from "../services/api";

const empty = { title: "", description: "", requiredSkills: "", salary: "", location: "" };

export default function PostJob() {
  const u = getUser();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const editId = params.get("edit");
  const [f, setF] = useState(empty);
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  useEffect(() => {
    if (editId) getJob(editId).then((r) => {
      const j = r.data;
      setF({ title: j.title, description: j.description, requiredSkills: j.requiredSkills, salary: j.salary, location: j.location });
    });
  }, [editId]);

  const submit = async (e) => {
    e.preventDefault(); setErr("");
    const body = { ...f, salary: Number(f.salary), companyId: u.profileId };
    try {
      if (editId) await updateJob(editId, body); else await createJob(body);
      nav("/manage-jobs");
    } catch (e) { setErr(errMsg(e)); }
  };

  return (
    <>
      <h2>{editId ? "Edit Job" : "Post a Job"}</h2>
      <form className="card" onSubmit={submit}>
        {err && <p className="error">{err}</p>}
        <input placeholder="Job title" required value={f.title} onChange={set("title")} />
        <textarea rows="5" placeholder="Job description" required value={f.description} onChange={set("description")} />
        <input placeholder="Required skills (comma separated)" required value={f.requiredSkills} onChange={set("requiredSkills")} />
        <input type="number" min="0" placeholder="Salary (₹ per year)" required value={f.salary} onChange={set("salary")} />
        <input placeholder="Location" required value={f.location} onChange={set("location")} />
        <button className="btn">{editId ? "Save Changes" : "Post Job"}</button>
      </form>
    </>
  );
}
