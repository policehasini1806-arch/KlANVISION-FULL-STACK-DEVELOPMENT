import { money } from "../services/api";

export default function OrderCard({ order, showCustomer, children }) {
  return (
    <div className="card">
      <div className="row">
        <h3>Order #{order.id}</h3>
        <span className={`badge ${order.status}`}>{order.status}</span>
      </div>
      <small>{new Date(order.orderDate).toLocaleString()}</small>
      {showCustomer && <p><b>{order.customer.name}</b> · {order.customer.email} · {order.customer.phone}</p>}
      <p>📍 {order.deliveryAddress}</p>
      <table className="items">
        <tbody>
          {order.items.map((i) => (
            <tr key={i.id}><td>{i.productName}</td><td>{i.quantity} × {money(i.unitPrice)}</td><td>{money(i.lineTotal)}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="total">Total: {money(order.totalAmount)}</p>
      <div className="actions">{children}</div>
    </div>
  );
}
