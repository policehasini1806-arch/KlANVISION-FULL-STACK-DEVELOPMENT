import axios from "axios";

export const API = "http://localhost:8080/api";
const api = axios.create({ baseURL: API });

// ---- session helpers ----
export const getUser = () => JSON.parse(localStorage.getItem("user") || "null");
export const setUser = (u) => localStorage.setItem("user", JSON.stringify(u));
export const logout = () => localStorage.removeItem("user");
export const errMsg = (e) => e.response?.data?.message || e.response?.data?.error || "Something went wrong";
export const homeFor = (role) => ({ ADMIN: "/admin", COMPANY: "/company", CANDIDATE: "/candidate" }[role] || "/login");

export const STATUSES = ["APPLIED", "SHORTLISTED", "INTERVIEW", "SELECTED", "REJECTED"];

// ---- auth ----
export const login = (d) => api.post("/auth/login", d);
export const registerCandidate = (d) => api.post("/auth/register", d);

// ---- candidates / companies ----
export const getCandidates = () => api.get("/candidates");
export const getCandidate = (id) => api.get(`/candidates/${id}`);
export const deleteCandidate = (id) => api.delete(`/candidates/${id}`);
export const getCompanies = () => api.get("/companies");
export const addCompany = (d) => api.post("/companies", d);
export const deleteCompany = (id) => api.delete(`/companies/${id}`);

// ---- jobs ----
export const searchJobs = (params) => api.get("/jobs/search", { params });
export const getAllJobs = () => api.get("/jobs");
export const getJob = (id) => api.get(`/jobs/${id}`);
export const getCompanyJobs = (companyId) => api.get(`/jobs/company/${companyId}`);
export const createJob = (d) => api.post("/jobs", d);
export const updateJob = (id, d) => api.put(`/jobs/${id}`, d);
export const setJobStatus = (id, status) => api.put(`/jobs/${id}/status`, null, { params: { status } });
export const deleteJob = (id) => api.delete(`/jobs/${id}`);

// ---- applications ----
export const applyForJob = (formData) => api.post("/applications", formData); // multipart (resume file)
export const getCandidateApplications = (id) => api.get(`/applications/candidate/${id}`);
export const getCompanyApplications = (id) => api.get(`/applications/company/${id}`);
export const updateApplicationStatus = (id, status) => api.put(`/applications/${id}/status`, null, { params: { status } });
export const resumeUrl = (applicationId) => `${API}/applications/${applicationId}/resume`;
