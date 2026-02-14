import { supabase } from "./supabaseClient";

const API_BASE_URL = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function getAccessToken() {
  if (!supabase) {
    return localStorage.getItem("access_token") || "";
  }

  const { data } = await supabase.auth.getSession();
  const token = data?.session?.access_token || "";

  if (token) {
    localStorage.setItem("access_token", token);
  }

  return token;
}

function handleUnauthorized() {
  localStorage.removeItem("access_token");
  window.dispatchEvent(new CustomEvent("api:unauthorized"));
}

export async function apiRequest(path, options = {}) {
  const token = await getAccessToken();

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });

  const payload = await response.json().catch(() => ({}));

  if (response.status === 401) {
    handleUnauthorized();
    throw new Error("Unauthorized. Please login again.");
  }

  if (!response.ok) {
    throw new Error(payload?.message || `Request failed with status ${response.status}`);
  }

  return payload;
}
