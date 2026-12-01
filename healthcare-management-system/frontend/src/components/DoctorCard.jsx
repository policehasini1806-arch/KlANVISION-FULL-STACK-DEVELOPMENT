export default function DoctorCard({ doctor, children }) {
  return (
    <div className="card">
      <h3>Dr. {doctor.name}</h3>
      <p className="tag">{doctor.specialization}</p>
      <p>{doctor.experience} yrs experience</p>
      <p>📞 {doctor.contact}</p>
      <p>✉️ {doctor.email}</p>
      <div className="actions">{children}</div>
    </div>
  );
}
