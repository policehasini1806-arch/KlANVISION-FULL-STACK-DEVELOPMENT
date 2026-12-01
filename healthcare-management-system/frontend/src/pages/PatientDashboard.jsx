import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUser, getPatientAppointments, cancelAppointment, rescheduleAppointment, TIME_SLOTS, errMsg } from "../services/api";
import AppointmentCard from "../components/AppointmentCard";

export default function PatientDashboard() {
  const u = getUser();
  const [appts, setAppts] = useState([]);
  const load = () => getPatientAppointments(u.profileId).then((r) => setAppts(r.data));
  useEffect(() => { load(); }, []);

  const today = new Date().toISOString().slice(0, 10);
  const upcoming = appts.filter((a) => (a.status === "SCHEDULED" || a.status === "RESCHEDULED") && a.appointmentDate >= today).reverse();

  const cancel = async (id) => {
    if (!confirm("Cancel this appointment?")) return;
    try { await cancelAppointment(id); load(); } catch (e) { alert(errMsg(e)); }
  };
  const reschedule = async (id) => {
    const appointmentDate = prompt("New date (YYYY-MM-DD):");
    const timeSlot = appointmentDate && prompt(`New time slot (HH:mm), e.g. ${TIME_SLOTS[2]}:`);
    if (!appointmentDate || !timeSlot) return;
    try { await rescheduleAppointment(id, { appointmentDate, timeSlot }); load(); } catch (e) { alert(errMsg(e)); }
  };

  return (
    <>
      <h2>Hello, {u.name}</h2>
      <Link className="btn" to="/book">+ Book Appointment</Link>
      <h3>Upcoming Appointments ({upcoming.length})</h3>
      <div className="grid">
        {upcoming.map((a) => (
          <AppointmentCard key={a.id} a={a}>
            <button className="btn" onClick={() => reschedule(a.id)}>Reschedule</button>
            <button className="btn danger" onClick={() => cancel(a.id)}>Cancel</button>
          </AppointmentCard>
        ))}
        {!upcoming.length && <p>No upcoming appointments.</p>}
      </div>
    </>
  );
}
