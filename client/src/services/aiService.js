import { apiRequest } from "./api";

export async function predictTomorrowDemand(payload = { days: 30 }) {
  const response = await apiRequest("/ai/predict-demand", {
    method: "POST",
    body: JSON.stringify(payload)
  });
  return response?.data || response;
}

export async function runWasteAnalysis(payload = { days: 30 }) {
  const response = await apiRequest("/ai/waste-analysis", {
    method: "POST",
    body: JSON.stringify(payload)
  });
  return response?.data || response;
}
