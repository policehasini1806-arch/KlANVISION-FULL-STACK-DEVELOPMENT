import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, searchDoctors } from "../services/api";
import DoctorCard from "../components/DoctorCard";

export default function SearchDoctors() {
  const [q, setQ] = useState("");
  const [doctors, setDoctors] = useState([]);
  const u = getUser();
  const nav = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => searchDoctors(q).then((r) => setDoctors(r.data)), 250);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <>
      <h2>Search Doctors</h2>
      <input className="search" placeholder="Search by name or specialization..." value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="grid">
        {doctors.map((d) => (
          <DoctorCard key={d.id} doctor={d}>
            {u.role === "PATIENT" && <button className="btn" onClick={() => nav(`/book?doctorId=${d.id}`)}>Book Appointment</button>}
          </DoctorCard>
        ))}
        {!doctors.length && <p>No doctors found.</p>}
      </div>
    </>
  );
}
