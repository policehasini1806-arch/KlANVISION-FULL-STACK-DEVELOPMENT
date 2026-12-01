import { useEffect, useState } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct, errMsg, money } from "../services/api";

const empty = { productCode: "", name: "", category: "", price: "", quantity: "", description: "" };

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [f, setF] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [err, setErr] = useState("");
  const load = () => getProducts({}).then((r) => setProducts(r.data));
  useEffect(() => { load(); }, []);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setErr("");
    const body = { ...f, price: Number(f.price), quantity: Number(f.quantity) };
    try {
      if (editId) await updateProduct(editId, body); else await createProduct(body);
      setF(empty); setEditId(null); load();
    } catch (e) { setErr(errMsg(e)); }
  };
  const edit = (p) => {
    setEditId(p.id);
    setF({ productCode: p.productCode, name: p.name, category: p.category, price: p.price, quantity: p.quantity, description: p.description || "" });
    window.scrollTo(0, 0);
  };
  const remove = async (p) => {
    if (!confirm(`Delete ${p.name}?`)) return;
    try { await deleteProduct(p.id); load(); } catch (e) { alert(errMsg(e)); }
  };

  return (
    <>
      <h2>Manage Products</h2>
      <form className="card formrow" onSubmit={submit}>
        {err && <p className="error">{err}</p>}
        <input placeholder="Product ID (e.g. P2001)" required disabled={!!editId} value={f.productCode} onChange={set("productCode")} />
        <input placeholder="Product name" required value={f.name} onChange={set("name")} />
        <input placeholder="Category" required value={f.category} onChange={set("category")} />
        <input type="number" step="0.01" min="0.01" placeholder="Price (₹)" required value={f.price} onChange={set("price")} />
        <input type="number" min="0" placeholder="Available quantity" required value={f.quantity} onChange={set("quantity")} />
        <input placeholder="Description (optional)" value={f.description} onChange={set("description")} />
        <button className="btn">{editId ? "Save Changes" : "Add Product"}</button>
        {editId && <button type="button" className="btn grey" onClick={() => { setEditId(null); setF(empty); }}>Cancel edit</button>}
      </form>
      <div className="card" style={{ overflowX: "auto" }}>
        <table className="items">
          <thead><tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr></thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.productCode}</td><td>{p.name}</td><td>{p.category}</td><td>{money(p.price)}</td>
                <td className={p.quantity <= 5 ? "lowtext" : ""}>{p.quantity}</td>
                <td><button className="btn" onClick={() => edit(p)}>Edit</button><button className="btn danger" onClick={() => remove(p)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
