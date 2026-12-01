import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getUser, getProducts, getCategories, addToCart, errMsg } from "../services/api";
import ProductCard from "../components/ProductCard";

export default function ProductList() {
  const u = getUser();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState(params.get("category") || "");
  const [cats, setCats] = useState([]);
  const [products, setProducts] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => { getCategories().then((r) => setCats(r.data)); }, []);
  useEffect(() => {
    const t = setTimeout(() => getProducts({ q, category }).then((r) => setProducts(r.data)), 250);
    return () => clearTimeout(t);
  }, [q, category]);

  const add = async (p) => {
    if (!u) return nav("/login");
    try { await addToCart(u.profileId, p.id, 1); setMsg(`✅ ${p.name} added to cart`); }
    catch (e) { setMsg("⚠️ " + errMsg(e)); }
  };

  return (
    <>
      <h2>Products</h2>
      <div className="filters">
        <input placeholder="Search by name, category or product ID..." value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {cats.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {msg && <p className="notice">{msg}</p>}
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p}>
            {u?.role !== "ADMIN" && <button className="btn" disabled={p.quantity <= 0} onClick={() => add(p)}>Add to cart</button>}
          </ProductCard>
        ))}
        {!products.length && <p>No products found.</p>}
      </div>
    </>
  );
}
