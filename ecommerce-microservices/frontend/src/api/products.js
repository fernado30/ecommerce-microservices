import axios from "axios";

const API_BASE = "http://localhost:5000";

export const getProducts = () => axios.get(`${API_BASE}/products`);
export const createProduct = (data) => axios.post(`${API_BASE}/products`, data);
