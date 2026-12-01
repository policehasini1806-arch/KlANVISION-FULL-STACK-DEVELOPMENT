import { useEffect, useState } from "react";
import { getUser, loadMyAppointments } from "../services/api";
import AppointmentCard from "../components/AppointmentCard";

export default function AppointmentHistory() {
  const u = getUser();
  const [appts, setAppts] = useState([]);
  const [filter, setFilter] = useState("ALL");
  useEffect(() => { loadMyAppointments(u).then((r) => setAppts(r.data)); }, []);

  const history = appts.filter((a) => (a.status === "COMPLETED" || a.status === "CANCELLED") && (filter === "ALL" || a.status === filter));

  return (
    <>
      <h2>Appointment History</h2>
      <select className="search" value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="ALL">Completed & Cancelled</option>
        <option value="COMPLETED">Completed</option>
        <option value="CANCELLED">Cancelled</option>
      </select>
      <div className="grid">
        {history.map((a) => <AppointmentCard key={a.id} a={a} />)}
        {!history.length && <p>No history yet.</p>}
      </div>
    </>
  );
}
