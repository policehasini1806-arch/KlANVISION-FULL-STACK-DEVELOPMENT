import { useEffect, useState } from "react";
import { getUser, getDoctorAppointments, updateStatus, cancelAppointment, errMsg } from "../services/api";
import AppointmentCard from "../components/AppointmentCard";

export default function DoctorDashboard() {
  const u = getUser();
  const [appts, setAppts] = useState([]);
  const load = () => getDoctorAppointments(u.profileId).then((r) => setAppts(r.data));
  useEffect(() => { load(); }, []);

  const today = new Date().toISOString().slice(0, 10);
  const upcoming = appts.filter((a) => (a.status === "SCHEDULED" || a.status === "RESCHEDULED") && a.appointmentDate >= today).reverse();
  const act = async (fn) => { try { await fn(); load(); } catch (e) { alert(errMsg(e)); } };

  return (
    <>
      <h2>Welcome, Dr. {u.name}</h2>
      <h3>Upcoming Appointments ({upcoming.length})</h3>
      <div className="grid">
        {upcoming.map((a) => (
          <AppointmentCard key={a.id} a={a}>
            <button className="btn" onClick={() => act(() => updateStatus(a.id, "COMPLETED"))}>Mark Completed</button>
            <button className="btn danger" onClick={() => act(() => cancelAppointment(a.id))}>Cancel</button>
          </AppointmentCard>
        ))}
        {!upcoming.length && <p>No upcoming appointments.</p>}
      </div>
    </>
  );
}
