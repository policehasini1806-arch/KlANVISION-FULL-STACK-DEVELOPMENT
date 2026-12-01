import { Link } from "react-router-dom";
import { money } from "../services/api";

export function StockBadge({ qty }) {
  if (qty <= 0) return <span className="badge out">Out of stock</span>;
  if (qty <= 5) return <span className="badge low">Only {qty} left</span>;
  return <span className="badge in">{qty} in stock</span>;
}

export default function ProductCard({ product, children }) {
  return (
    <div className="card">
      <div className="row"><span className="tag">{product.category}</span><small>ID: {product.productCode}</small></div>
      <h3>{product.name}</h3>
      <p className="price">{money(product.price)}</p>
      <StockBadge qty={product.quantity} />
      <div className="actions">
        <Link className="btn grey" to={`/products/${product.id}`}>Details</Link>
        {children}
      </div>
    </div>
  );
}
