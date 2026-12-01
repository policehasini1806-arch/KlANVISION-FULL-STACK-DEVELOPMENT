import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getUser, getProduct, addToCart, errMsg, money } from "../services/api";
import { StockBadge } from "../components/ProductCard";

export default function ProductDetails() {
  const { id } = useParams();
  const u = getUser();
  const nav = useNavigate();
  const [p, setP] = useState(null);
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => { getProduct(id).then((r) => setP(r.data)).catch((e) => setErr(errMsg(e))); }, [id]);

  const add = async () => {
    if (!u) return nav("/login");
    setErr(""); setMsg("");
    try { await addToCart(u.profileId, p.id, qty); setMsg("✅ Added to cart"); } catch (e) { setErr(errMsg(e)); }
  };

  if (!p) return err ? <p className="error">{err}</p> : <p>Loading...</p>;
  return (
    <>
      <Link to="/products">← Back to products</Link>
      <div className="card">
        <span className="tag">{p.category}</span>
        <h2>{p.name}</h2>
        <p><small>Product ID: {p.productCode}</small></p>
        <p className="price">{money(p.price)}</p>
        <StockBadge qty={p.quantity} />
        <p>{p.description || "No description available."}</p>
        {u?.role !== "ADMIN" && p.quantity > 0 && (
          <div className="actions">
            <input type="number" min="1" max={p.quantity} value={qty} style={{ width: 90 }}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))} />
            <button className="btn" onClick={add}>Add to cart</button>
          </div>
        )}
        {msg && <p className="success">{msg} · <Link to="/cart">View cart</Link></p>}
        {err && <p className="error">{err}</p>}
      </div>
    </>
  );
}
