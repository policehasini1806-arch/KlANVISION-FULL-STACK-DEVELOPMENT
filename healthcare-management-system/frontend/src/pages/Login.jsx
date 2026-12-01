import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login, setUser, errMsg } from "../services/api";

const home = { ADMIN: "/admin", DOCTOR: "/doctor", PATIENT: "/patient" };

export default function Login() {
  const [f, setF] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await login(f);
      setUser(data);
      nav(home[data.role]);
    } catch (e) { setErr(errMsg(e)); }
  };

  return (
    <div className="auth">
      <form className="card" onSubmit={submit}>
        <h2>Login</h2>
        {err && <p className="error">{err}</p>}
        <input placeholder="Email" type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <input placeholder="Password" type="password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
        <button className="btn">Login</button>
        <p>New patient? <Link to="/register">Register</Link></p>
        <small>Default admin: admin@health.com / admin123</small>
      </form>
    </div>
  );
}
