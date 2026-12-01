import { useEffect, useState } from "react";
import { getUser, getMyOrders, cancelOrder, errMsg } from "../services/api";
import OrderCard from "../components/OrderCard";

export default function MyOrders() {
  const u = getUser();
  const [orders, setOrders] = useState([]);
  const load = () => getMyOrders(u.profileId).then((r) => setOrders(r.data));
  useEffect(() => { load(); }, []);

  const cancel = async (id) => {
    if (!confirm("Cancel this order?")) return;
    try { await cancelOrder(id); load(); } catch (e) { alert(errMsg(e)); load(); }
  };

  return (
    <>
      <h2>My Orders</h2>
      <div className="grid">
        {orders.map((o) => (
          <OrderCard key={o.id} order={o}>
            {(o.status === "PLACED" || o.status === "PROCESSING") &&
              <button className="btn danger" onClick={() => cancel(o.id)}>Cancel Order</button>}
          </OrderCard>
        ))}
        {!orders.length && <p>You haven't placed any orders yet.</p>}
      </div>
    </>
  );
}
