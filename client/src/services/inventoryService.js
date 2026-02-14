import { apiRequest } from "./api";

export async function getInventoryItems() {
  const payload = await apiRequest("/inventory");
  return Array.isArray(payload) ? payload : payload?.data || [];
}

export async function updateInventoryItem(id, updates) {
  return apiRequest(`/inventory/${id}`, {
    method: "PUT",
    body: JSON.stringify(updates)
  });
}
