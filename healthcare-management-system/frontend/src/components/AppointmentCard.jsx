export default function AppointmentCard({ a, children }) {
  return (
    <div className="card appt">
      <div className="row">
        <h3>{a.appointmentDate} · {a.timeSlot}</h3>
        <span className={`badge ${a.status}`}>{a.status}</span>
      </div>
      <p><b>Doctor:</b> Dr. {a.doctor.name} ({a.doctor.specialization})</p>
      <p><b>Patient:</b> {a.patient.name}</p>
      {a.reason && <p><b>Reason:</b> {a.reason}</p>}
      <div className="actions">{children}</div>
    </div>
  );
}
