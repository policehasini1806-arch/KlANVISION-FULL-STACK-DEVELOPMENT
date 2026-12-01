import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:8080/api" });

// ---- session helpers (stored in localStorage) ----
export const getUser = () => JSON.parse(localStorage.getItem("user") || "null");
export const setUser = (u) => localStorage.setItem("user", JSON.stringify(u));
export const logout = () => localStorage.removeItem("user");
export const errMsg = (e) => e.response?.data?.message || e.response?.data?.error || "Something went wrong";

export const TIME_SLOTS = [];
for (let h = 9; h < 17; h++) for (const m of ["00", "30"]) TIME_SLOTS.push(`${String(h).padStart(2, "0")}:${m}`);

// ---- API calls ----
export const login = (d) => api.post("/auth/login", d);
export const registerPatient = (d) => api.post("/auth/register", d);
export const getDoctors = () => api.get("/doctors");
export const searchDoctors = (q) => api.get("/doctors/search", { params: { q } });
export const addDoctor = (d) => api.post("/doctors", d);
export const deleteDoctor = (id) => api.delete(`/doctors/${id}`);
export const getPatients = () => api.get("/patients");
export const getAppointments = () => api.get("/appointments");
export const getPatientAppointments = (id) => api.get(`/appointments/patient/${id}`);
export const getDoctorAppointments = (id) => api.get(`/appointments/doctor/${id}`);
export const getBookedSlots = (doctorId, date) => api.get("/appointments/booked", { params: { doctorId, date } });
export const bookAppointment = (d) => api.post("/appointments", d);
export const cancelAppointment = (id) => api.put(`/appointments/${id}/cancel`);
export const updateStatus = (id, status) => api.put(`/appointments/${id}/status`, null, { params: { status } });
export const rescheduleAppointment = (id, d) => api.put(`/appointments/${id}/reschedule`, d);

// Loads appointments for whichever role is logged in
export const loadMyAppointments = (u) =>
  u.role === "ADMIN" ? getAppointments() : u.role === "DOCTOR" ? getDoctorAppointments(u.profileId) : getPatientAppointments(u.profileId);
