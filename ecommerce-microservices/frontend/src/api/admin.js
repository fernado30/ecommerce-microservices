import axios from "axios";

const API_BASE = "http://localhost:5000";

export const deleteProduct = (productId) =>
  axios.delete(`${API_BASE}/products/${productId}`);

export const getAllOrders = () =>
  axios.get(`${API_BASE}/orders`);

export const updateProductSale = (productId, data) =>
  axios.put(`${API_BASE}/products/${productId}/sale`, data);

export const updateOrderStatus = (orderId, status) =>
  axios.put(`${API_BASE}/orders/${orderId}/status`, { status });

export const setProductImageUrl = (productId, imageUrl) =>
  axios.put(`${API_BASE}/products/${productId}/image`, { image_url: imageUrl });

export const setProductDescription = (productId, description) =>
  axios.put(`${API_BASE}/products/${productId}/description`, { description });

export const setProductName = (productId, name) =>
  axios.put(`${API_BASE}/products/${productId}/name`, { name });

export const setProductCategory = (productId, categoryId) =>
  axios.put(`${API_BASE}/products/${productId}/category`, { category_id: categoryId });
