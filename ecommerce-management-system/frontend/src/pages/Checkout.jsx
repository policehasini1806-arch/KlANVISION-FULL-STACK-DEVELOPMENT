import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUser, getCart, getCustomer, placeOrder, errMsg, money } from "../services/api";

export default function Checkout() {
  const u = getUser();
  const nav = useNavigate();
  const [cart, setCart] = useState(null);
  const [address, setAddress] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getCart(u.profileId).then((r) => setCart(r.data));
    getCustomer(u.profileId).then((r) => setAddress(r.data.address));
  }, []);

  const submit = async (e) => {
    e.preventDefault(); setErr(""); setBusy(true);
    try {
      await placeOrder({ customerId: u.profileId, deliveryAddress: address });
      alert("Order placed successfully!");
      nav("/orders");
    } catch (e) { setErr(errMsg(e)); setBusy(false); }
  };

  if (!cart) return <p>Loading...</p>;
  if (!cart.items.length) return <p>Your cart is empty. <Link to="/products">Shop now</Link></p>;
  return (
    <>
      <h2>Checkout</h2>
      <div className="card">
        <table className="items"><tbody>
          {cart.items.map((i) => (
            <tr key={i.product.id}><td>{i.product.name}</td><td>{i.quantity} × {money(i.product.price)}</td><td>{money(i.subtotal)}</td></tr>
          ))}
        </tbody></table>
        <p className="total">Total: {money(cart.total)}</p>
      </div>
      <form className="card" onSubmit={submit}>
        {err && <p className="error">{err}</p>}
        <label>Delivery address</label>
        <textarea rows="3" required value={address} onChange={(e) => setAddress(e.target.value)} />
        <button className="btn" disabled={busy}>{busy ? "Placing..." : "Place Order"}</button>
        <Link className="btn grey" to="/cart">Back to cart</Link>
      </form>
    </>
  );
}
