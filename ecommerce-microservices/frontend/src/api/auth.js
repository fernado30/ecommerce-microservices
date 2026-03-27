import axios from "axios";

const API_BASE = "http://localhost:5000";

export const loginAPI = (data) => axios.post(`${API_BASE}/auth/login`, data);

export const registerAPI = (data) => axios.post(`${API_BASE}/auth/register`, data);
