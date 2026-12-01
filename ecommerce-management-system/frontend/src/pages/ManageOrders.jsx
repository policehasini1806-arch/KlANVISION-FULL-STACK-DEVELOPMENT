import { useEffect, useState } from "react";
import { getAllOrders, setOrderStatus, cancelOrder, errMsg } from "../services/api";
import OrderCard from "../components/OrderCard";

const NEXT = { PLACED: "PROCESSING", PROCESSING: "SHIPPED", SHIPPED: "DELIVERED" };
const STATUSES = ["PLACED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const load = () => getAllOrders().then((r) => setOrders(r.data));
  useEffect(() => { load(); }, []);

  const act = async (fn, msg) => {
    if (msg && !confirm(msg)) return;
    try { await fn(); } catch (e) { alert(errMsg(e)); }
    load();
  };
  const shown = orders.filter((o) => filter === "ALL" || o.status === filter);

  return (
    <>
      <h2>Manage Orders</h2>
      <select className="search" value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="ALL">All statuses</option>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <div className="grid">
        {shown.map((o) => (
          <OrderCard key={o.id} order={o} showCustomer>
            {NEXT[o.status] && <button className="btn" onClick={() => act(() => setOrderStatus(o.id, NEXT[o.status]))}>Mark {NEXT[o.status]}</button>}
            {(o.status === "PLACED" || o.status === "PROCESSING") &&
              <button className="btn danger" onClick={() => act(() => cancelOrder(o.id), "Cancel this order and restore stock?")}>Cancel</button>}
          </OrderCard>
        ))}
        {!shown.length && <p>No orders found.</p>}
      </div>
    </>
  );
}
