import axios from "axios";

const API_BASE = "http://localhost:5000";

export const getCart = (userId) =>
  axios.get(`${API_BASE}/cart`, { params: { user_id: userId } });
export const addToCart = (data) => axios.post(`${API_BASE}/cart`, data);
export const clearCart = (userId) => axios.delete(`${API_BASE}/cart`, { params: { user_id: userId } });
export const removeFromCart = (itemId) =>
  axios.delete(`${API_BASE}/cart/${itemId}`);
