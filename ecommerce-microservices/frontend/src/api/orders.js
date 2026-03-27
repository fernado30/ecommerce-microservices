import axios from "axios";

const API_BASE = "http://localhost:5000";

export const getOrders = (userId) =>
  axios.get(`${API_BASE}/orders`, { params: { user_id: userId } });

export const createOrder = (data) =>
  axios.post(`${API_BASE}/orders`, data);

export const updateOrderStatus = (orderId, status) =>
  axios.put(`${API_BASE}/orders/${orderId}/status`, { status });

export const deleteOrder = (orderId) =>
  axios.delete(`${API_BASE}/orders/${orderId}`);
