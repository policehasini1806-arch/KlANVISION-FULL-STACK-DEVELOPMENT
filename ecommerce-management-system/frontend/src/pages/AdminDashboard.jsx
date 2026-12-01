import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, getAllOrders, getCustomers, money } from "../services/api";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  useEffect(() => {
    getProducts({}).then((r) => setProducts(r.data));
    getAllOrders().then((r) => setOrders(r.data));
    getCustomers().then((r) => setCustomers(r.data));
  }, []);

  const revenue = orders.filter((o) => o.status !== "CANCELLED").reduce((s, o) => s + Number(o.totalAmount), 0);
  const low = products.filter((p) => p.quantity <= 5);

  return (
    <>
      <h2>Admin Dashboard</h2>
      <div className="stats">
        <div className="stat"><b>{products.length}</b>Products</div>
        <div className="stat"><b>{orders.length}</b>Orders</div>
        <div className="stat"><b>{customers.length}</b>Customers</div>
        <div className="stat"><b>{money(revenue)}</b>Revenue</div>
      </div>
      <Link className="btn" to="/admin/products">Manage Products</Link>
      <Link className="btn" to="/admin/orders">Manage Orders</Link>

      <h3>Low stock (5 or fewer)</h3>
      <div className="card">
        {low.length ? low.map((p) => <p key={p.id}>{p.name} <small>({p.productCode})</small> — <b>{p.quantity}</b> left</p>) : <p>All products are well stocked.</p>}
      </div>

      <h3>Customers</h3>
      <div className="card" style={{ overflowX: "auto" }}>
        <table className="items">
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Address</th></tr></thead>
          <tbody>{customers.map((c) => <tr key={c.id}><td>{c.name}</td><td>{c.email}</td><td>{c.phone}</td><td>{c.address}</td></tr>)}</tbody>
        </table>
        {!customers.length && <p>No customers yet.</p>}
      </div>
    </>
  );
}
