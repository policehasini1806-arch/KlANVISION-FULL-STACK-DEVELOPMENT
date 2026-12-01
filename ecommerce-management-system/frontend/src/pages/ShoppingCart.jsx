import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUser, getCart, updateCartItem, removeCartItem, errMsg, money } from "../services/api";
import CartItem from "../components/CartItem";

export default function ShoppingCart() {
  const u = getUser();
  const [cart, setCart] = useState(null);
  const [err, setErr] = useState("");
  useEffect(() => { getCart(u.profileId).then((r) => setCart(r.data)); }, []);

  const run = async (fn) => {
    setErr("");
    try { const r = await fn(); setCart(r.data); } catch (e) { setErr(errMsg(e)); }
  };

  if (!cart) return <p>Loading...</p>;
  return (
    <>
      <h2>Shopping Cart</h2>
      {err && <p className="error">{err}</p>}
      {cart.items.map((i) => (
        <CartItem key={i.product.id} item={i}
          onQty={(pid, q) => run(() => updateCartItem(u.profileId, pid, q))}
          onRemove={(pid) => run(() => removeCartItem(u.profileId, pid))} />
      ))}
      {!cart.items.length ? (
        <p>Your cart is empty. <Link to="/products">Continue shopping</Link></p>
      ) : (
        <div className="card row">
          <h3>Total: {money(cart.total)}</h3>
          <Link className="btn" to="/checkout">Proceed to Checkout</Link>
        </div>
      )}
    </>
  );
}
