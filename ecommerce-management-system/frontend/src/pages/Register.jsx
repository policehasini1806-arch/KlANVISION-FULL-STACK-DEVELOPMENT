import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerCustomer, errMsg } from "../services/api";

export default function Register() {
  const [f, setF] = useState({ name: "", email: "", phone: "", address: "", password: "" });
  const [err, setErr] = useState("");
  const nav = useNavigate();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(f.phone)) return setErr("Phone must be 10 digits");
    try {
      await registerCustomer(f);
      alert("Registration successful! Please login.");
      nav("/login");
    } catch (e) { setErr(errMsg(e)); }
  };

  return (
    <div className="auth">
      <form className="card wide" onSubmit={submit}>
        <h2>Customer Registration</h2>
        {err && <p className="error">{err}</p>}
        <input placeholder="Full name" required value={f.name} onChange={set("name")} />
        <input type="email" placeholder="Email" required value={f.email} onChange={set("email")} />
        <input placeholder="Phone (10 digits)" required value={f.phone} onChange={set("phone")} />
        <textarea rows="3" placeholder="Delivery address" required value={f.address} onChange={set("address")} />
        <input type="password" minLength={6} placeholder="Password (min 6 chars)" required value={f.password} onChange={set("password")} />
        <button className="btn">Register</button>
        <p>Already registered? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
