import { apiRequest } from "./api";

export async function getMenuItems() {
  const payload = await apiRequest("/menu");
  return Array.isArray(payload) ? payload : payload?.data || [];
}

export async function createMenuItem(menuItem) {
  return apiRequest("/menu", {
    method: "POST",
    body: JSON.stringify(menuItem)
  });
}

export async function updateMenuItem(id, updates) {
  return apiRequest(`/menu/${id}`, {
    method: "PUT",
    body: JSON.stringify(updates)
  });
}

export async function deleteMenuItem(id) {
  return apiRequest(`/menu/${id}`, {
    method: "DELETE"
  });
}
