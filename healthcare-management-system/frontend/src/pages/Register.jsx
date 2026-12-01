import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerPatient, errMsg } from "../services/api";

export default function Register() {
  const [f, setF] = useState({ name: "", email: "", phone: "", age: "", gender: "Male", password: "" });
  const [err, setErr] = useState("");
  const nav = useNavigate();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(f.phone)) return setErr("Phone must be 10 digits");
    try {
      await registerPatient({ ...f, age: Number(f.age) });
      alert("Registration successful! Please login.");
      nav("/login");
    } catch (e) { setErr(errMsg(e)); }
  };

  return (
    <div className="auth">
      <form className="card" onSubmit={submit}>
        <h2>Patient Registration</h2>
        {err && <p className="error">{err}</p>}
        <input placeholder="Full name" required value={f.name} onChange={set("name")} />
        <input placeholder="Email" type="email" required value={f.email} onChange={set("email")} />
        <input placeholder="Phone (10 digits)" required value={f.phone} onChange={set("phone")} />
        <input placeholder="Age" type="number" min="0" max="120" required value={f.age} onChange={set("age")} />
        <select value={f.gender} onChange={set("gender")}><option>Male</option><option>Female</option><option>Other</option></select>
        <input placeholder="Password (min 6 chars)" type="password" minLength={6} required value={f.password} onChange={set("password")} />
        <button className="btn">Register</button>
        <p>Already registered? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
