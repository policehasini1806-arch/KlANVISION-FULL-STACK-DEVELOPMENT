import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, getCategories } from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [cats, setCats] = useState([]);
  useEffect(() => {
    getProducts({}).then((r) => setProducts(r.data.slice(0, 4)));
    getCategories().then((r) => setCats(r.data));
  }, []);

  return (
    <>
      <div className="hero">
        <h1>Welcome to ShopEasy</h1>
        <p>Browse products, fill your cart and order in a few clicks.</p>
        <Link className="btn light" to="/products">Shop now</Link>
      </div>
      <h3>Categories</h3>
      <div className="chips">
        {cats.map((c) => <Link key={c} className="chip" to={`/products?category=${encodeURIComponent(c)}`}>{c}</Link>)}
      </div>
      <h3>Featured products</h3>
      <div className="grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </>
  );
}
