import { useEffect, useState } from "react";
import { getDoctors, addDoctor, deleteDoctor, errMsg } from "../services/api";
import DoctorCard from "../components/DoctorCard";

const empty = { name: "", specialization: "", experience: "", contact: "", email: "", password: "" };

export default function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [f, setF] = useState(empty);
  const [err, setErr] = useState("");
  const load = () => getDoctors().then((r) => setDoctors(r.data));
  useEffect(() => { load(); }, []);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setErr("");
    try { await addDoctor({ ...f, experience: Number(f.experience) }); setF(empty); load(); }
    catch (e) { setErr(errMsg(e)); }
  };
  const remove = async (id) => {
    if (!confirm("Delete this doctor?")) return;
    try { await deleteDoctor(id); load(); } catch (e) { alert(errMsg(e)); }
  };

  return (
    <>
      <h2>Manage Doctors</h2>
      <form className="card formrow" onSubmit={submit}>
        {err && <p className="error">{err}</p>}
        <input placeholder="Name" required value={f.name} onChange={set("name")} />
        <input placeholder="Specialization" required value={f.specialization} onChange={set("specialization")} />
        <input placeholder="Experience (years)" type="number" min="0" required value={f.experience} onChange={set("experience")} />
        <input placeholder="Contact (10 digits)" required value={f.contact} onChange={set("contact")} />
        <input placeholder="Email (login)" type="email" required value={f.email} onChange={set("email")} />
        <input placeholder="Password (default doctor123)" type="password" value={f.password} onChange={set("password")} />
        <button className="btn">Add Doctor</button>
      </form>
      <div className="grid">
        {doctors.map((d) => (
          <DoctorCard key={d.id} doctor={d}>
            <button className="btn danger" onClick={() => remove(d.id)}>Delete</button>
          </DoctorCard>
        ))}
      </div>
    </>
  );
}
