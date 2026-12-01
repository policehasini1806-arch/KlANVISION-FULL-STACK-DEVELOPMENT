import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:8080/api" });

// ---- session helpers ----
export const getUser = () => JSON.parse(localStorage.getItem("user") || "null");
export const setUser = (u) => localStorage.setItem("user", JSON.stringify(u));
export const logout = () => localStorage.removeItem("user");
export const errMsg = (e) => e.response?.data?.message || e.response?.data?.error || "Something went wrong";
export const homeFor = (role) => (role === "ADMIN" ? "/admin" : "/");
export const money = (n) => "₹" + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ---- auth ----
export const login = (d) => api.post("/auth/login", d);
export const registerCustomer = (d) => api.post("/auth/register", d);

// ---- customers ----
export const getCustomers = () => api.get("/customers");
export const getCustomer = (id) => api.get(`/customers/${id}`);
export const updateCustomer = (id, d) => api.put(`/customers/${id}`, d);

// ---- products ----
export const getProducts = (params) => api.get("/products", { params });
export const getCategories = () => api.get("/products/categories");
export const getProduct = (id) => api.get(`/products/${id}`);
export const createProduct = (d) => api.post("/products", d);
export const updateProduct = (id, d) => api.put(`/products/${id}`, d);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

// ---- cart ----
export const getCart = (cid) => api.get(`/cart/${cid}`);
export const addToCart = (cid, productId, quantity) => api.post(`/cart/${cid}/items`, { productId, quantity });
export const updateCartItem = (cid, productId, quantity) => api.put(`/cart/${cid}/items/${productId}`, { quantity });
export const removeCartItem = (cid, productId) => api.delete(`/cart/${cid}/items/${productId}`);

// ---- orders ----
export const placeOrder = (d) => api.post("/orders", d);
export const getMyOrders = (cid) => api.get(`/orders/customer/${cid}`);
export const getAllOrders = () => api.get("/orders");
export const cancelOrder = (id) => api.put(`/orders/${id}/cancel`);
export const setOrderStatus = (id, status) => api.put(`/orders/${id}/status`, null, { params: { status } });
