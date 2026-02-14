import { apiRequest } from "./api";

export async function getOrders() {
  const payload = await apiRequest("/orders");
  return Array.isArray(payload) ? payload : payload?.data || [];
}

export async function updateOrderStatus(orderId, status) {
  return apiRequest(`/orders/${orderId}/status`, {
    method: "PUT",
    body: JSON.stringify({ status })
  });
}
