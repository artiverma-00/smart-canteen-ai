import { supabase } from "../config/supabaseClient.js";

export async function listInventory() {
  const { data, error } = await supabase.from("inventory").select("*").order("item_name", { ascending: true });
  if (error) throw error;
  return data;
}

export async function saveInventory(id, payload) {
  const { data, error } = await supabase
    .from("inventory")
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
}
