import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerCandidate, errMsg } from "../services/api";

export default function CandidateRegister() {
  const [f, setF] = useState({ name: "", email: "", phone: "", skills: "", education: "", experience: "", password: "" });
  const [err, setErr] = useState("");
  const nav = useNavigate();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(f.phone)) return setErr("Phone must be 10 digits");
    try {
      await registerCandidate({ ...f, experience: Number(f.experience) });
      alert("Registration successful! Please login.");
      nav("/login");
    } catch (e) { setErr(errMsg(e)); }
  };

  return (
    <div className="auth">
      <form className="card wide" onSubmit={submit}>
        <h2>Candidate Registration</h2>
        {err && <p className="error">{err}</p>}
        <input placeholder="Full name" required value={f.name} onChange={set("name")} />
        <input type="email" placeholder="Email" required value={f.email} onChange={set("email")} />
        <input placeholder="Phone (10 digits)" required value={f.phone} onChange={set("phone")} />
        <input placeholder="Skills (comma separated, e.g. Java, React, SQL)" required value={f.skills} onChange={set("skills")} />
        <input placeholder="Education (e.g. B.Tech CSE)" required value={f.education} onChange={set("education")} />
        <input type="number" min="0" max="60" placeholder="Experience (years)" required value={f.experience} onChange={set("experience")} />
        <input type="password" minLength={6} placeholder="Password (min 6 chars)" required value={f.password} onChange={set("password")} />
        <button className="btn">Register</button>
        <p>Already registered? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
