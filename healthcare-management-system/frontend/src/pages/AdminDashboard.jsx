import { useEffect, useState } from "react";
import { getAppointments, getDoctors, getPatients, updateStatus, cancelAppointment, errMsg } from "../services/api";
import AppointmentCard from "../components/AppointmentCard";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ doctors: 0, patients: 0 });
  const [appts, setAppts] = useState([]);

  const load = async () => {
    const [d, p, a] = await Promise.all([getDoctors(), getPatients(), getAppointments()]);
    setStats({ doctors: d.data.length, patients: p.data.length });
    setAppts(a.data);
  };
  useEffect(() => { load(); }, []);

  const act = async (fn) => { try { await fn(); load(); } catch (e) { alert(errMsg(e)); } };
  const active = (a) => a.status === "SCHEDULED" || a.status === "RESCHEDULED";

  return (
    <>
      <h2>Admin Dashboard</h2>
      <div className="stats">
        <div className="stat"><b>{stats.doctors}</b>Doctors</div>
        <div className="stat"><b>{stats.patients}</b>Patients</div>
        <div className="stat"><b>{appts.length}</b>Appointments</div>
        <div className="stat"><b>{appts.filter(active).length}</b>Active</div>
      </div>
      <h3>All Appointments</h3>
      <div className="grid">
        {appts.map((a) => (
          <AppointmentCard key={a.id} a={a}>
            {active(a) && <>
              <button className="btn" onClick={() => act(() => updateStatus(a.id, "COMPLETED"))}>Mark Completed</button>
              <button className="btn danger" onClick={() => act(() => cancelAppointment(a.id))}>Cancel</button>
            </>}
          </AppointmentCard>
        ))}
        {!appts.length && <p>No appointments yet.</p>}
      </div>
    </>
  );
}
