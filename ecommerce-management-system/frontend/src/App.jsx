import { Navigate, Route, Routes } from "react-router-dom";
import { getUser, homeFor } from "./services/api";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetails";
import ShoppingCart from "./pages/ShoppingCart";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import AdminDashboard from "./pages/AdminDashboard";
import ManageProducts from "./pages/ManageProducts";
import ManageOrders from "./pages/ManageOrders";

function Page({ roles, children }) {
  const u = getUser();
  if (roles) {
    if (!u) return <Navigate to="/login" replace />;
    if (!roles.includes(u.role)) return <Navigate to={homeFor(u.role)} replace />;
  }
  return (<><Navbar /><main className="content">{children}</main></>);
}

export default function App() {
  const u = getUser();
  return (
    <Routes>
      <Route path="/" element={u?.role === "ADMIN" ? <Navigate to="/admin" replace /> : <Page><Home /></Page>} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/products" element={<Page><ProductList /></Page>} />
      <Route path="/products/:id" element={<Page><ProductDetails /></Page>} />
      <Route path="/cart" element={<Page roles={["CUSTOMER"]}><ShoppingCart /></Page>} />
      <Route path="/checkout" element={<Page roles={["CUSTOMER"]}><Checkout /></Page>} />
      <Route path="/orders" element={<Page roles={["CUSTOMER"]}><MyOrders /></Page>} />
      <Route path="/admin" element={<Page roles={["ADMIN"]}><AdminDashboard /></Page>} />
      <Route path="/admin/products" element={<Page roles={["ADMIN"]}><ManageProducts /></Page>} />
      <Route path="/admin/orders" element={<Page roles={["ADMIN"]}><ManageOrders /></Page>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
