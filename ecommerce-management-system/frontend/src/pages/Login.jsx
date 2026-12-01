import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login, setUser, errMsg, homeFor } from "../services/api";

export default function Login() {
  const [f, setF] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await login(f);
      setUser(data);
      nav(homeFor(data.role));
    } catch (e) { setErr(errMsg(e)); }
  };

  return (
    <div className="auth">
      <form className="card" onSubmit={submit}>
        <h2>Login</h2>
        {err && <p className="error">{err}</p>}
        <input type="email" placeholder="Email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <input type="password" placeholder="Password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
        <button className="btn">Login</button>
        <p>New customer? <Link to="/register">Register</Link> · <Link to="/products">Browse products</Link></p>
        <small>Default admin: admin@shop.com / admin123</small>
      </form>
    </div>
  );
}
