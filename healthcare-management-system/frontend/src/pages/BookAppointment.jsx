import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getUser, getDoctors, getBookedSlots, bookAppointment, TIME_SLOTS, errMsg } from "../services/api";

export default function BookAppointment() {
  const u = getUser();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const today = new Date().toISOString().slice(0, 10);
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState(params.get("doctorId") || "");
  const [date, setDate] = useState(today);
  const [slot, setSlot] = useState("");
  const [reason, setReason] = useState("");
  const [booked, setBooked] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => { getDoctors().then((r) => setDoctors(r.data)); }, []);
  useEffect(() => {
    setSlot("");
    if (doctorId && date) getBookedSlots(doctorId, date).then((r) => setBooked(r.data));
  }, [doctorId, date]);

  const submit = async (e) => {
    e.preventDefault(); setErr("");
    if (!doctorId) return setErr("Please select a doctor");
    if (!slot) return setErr("Please select a time slot");
    try {
      await bookAppointment({ patientId: u.profileId, doctorId: Number(doctorId), appointmentDate: date, timeSlot: slot, reason });
      alert("Appointment booked!");
      nav("/patient");
    } catch (e) {
      setErr(errMsg(e));
      getBookedSlots(doctorId, date).then((r) => setBooked(r.data));
    }
  };

  return (
    <>
      <h2>Book Appointment</h2>
      <form className="card" onSubmit={submit}>
        {err && <p className="error">{err}</p>}
        <label>Doctor</label>
        <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
          <option value="">-- Select doctor --</option>
          {doctors.map((d) => <option key={d.id} value={d.id}>Dr. {d.name} — {d.specialization}</option>)}
        </select>
        <label>Date</label>
        <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
        <label>Time slot (greyed out = already booked)</label>
        <div className="slots">
          {TIME_SLOTS.map((t) => (
            <button type="button" key={t} disabled={booked.includes(t)} className={`slot ${slot === t ? "sel" : ""}`} onClick={() => setSlot(t)}>{t}</button>
          ))}
        </div>
        <label>Reason (optional)</label>
        <textarea rows="3" value={reason} onChange={(e) => setReason(e.target.value)} />
        <button className="btn">Confirm Booking</button>
      </form>
    </>
  );
}
