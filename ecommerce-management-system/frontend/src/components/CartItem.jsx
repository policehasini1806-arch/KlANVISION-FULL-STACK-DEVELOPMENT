import { money } from "../services/api";

export default function CartItem({ item, onQty, onRemove }) {
  const p = item.product;
  return (
    <div className="card cartitem">
      <div>
        <h3>{p.name}</h3>
        <small>{p.productCode} · {money(p.price)} each</small>
        {item.quantity > p.quantity && <p className="error">Only {p.quantity} in stock now</p>}
      </div>
      <div className="qty">
        <button className="btn grey" disabled={item.quantity <= 1} onClick={() => onQty(p.id, item.quantity - 1)}>−</button>
        <b>{item.quantity}</b>
        <button className="btn grey" disabled={item.quantity >= p.quantity} onClick={() => onQty(p.id, item.quantity + 1)}>+</button>
      </div>
      <b>{money(item.subtotal)}</b>
      <button className="btn danger" onClick={() => onRemove(p.id)}>Remove</button>
    </div>
  );
}
