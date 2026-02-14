import { apiRequest } from "./api";

export async function getDailySales() {
  const payload = await apiRequest("/analytics/daily-sales");
  return payload?.data || payload;
}

export async function getTopItems() {
  const payload = await apiRequest("/analytics/top-items");
  return payload?.data || payload;
}
