import { supabase } from "../config/supabaseClient.js";

export async function fetchDailySales() {
  const { data, error } = await supabase.from("daily_sales").select("*").order("date", { ascending: true });
  if (error) throw error;
  return data;
}

export async function fetchTopItems() {
  const { data, error } = await supabase
    .from("order_items")
    .select("menu_item_id, quantity, menu_items(name)");

  if (error) throw error;

  const aggregated = new Map();
  for (const row of data || []) {
    const key = row.menu_item_id;
    const name = row?.menu_items?.name || "Unknown Item";
    const current = aggregated.get(key) || { menu_item_id: key, name, total_quantity: 0 };
    current.total_quantity += Number(row.quantity || 0);
    aggregated.set(key, current);
  }

  return [...aggregated.values()].sort((a, b) => b.total_quantity - a.total_quantity).slice(0, 10);
}
