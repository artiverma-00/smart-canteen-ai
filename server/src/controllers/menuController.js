import { supabase } from "../config/supabaseClient.js";
import { successResponse } from "../utils/responseFormatter.js";

export async function getAllMenuItems(_req, res, next) {
  try {
    const { data, error } = await supabase.from("menu_items").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return res.status(200).json(successResponse(data));
  } catch (error) {
    return next(error);
  }
}

export async function createMenuItem(req, res, next) {
  try {
    const { data, error } = await supabase.from("menu_items").insert(req.body).select().single();
    if (error) throw error;
    return res.status(201).json(successResponse(data));
  } catch (error) {
    return next(error);
  }
}

export async function updateMenuItem(req, res, next) {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from("menu_items")
      .update(req.body)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return res.status(200).json(successResponse(data));
  } catch (error) {
    return next(error);
  }
}

export async function deleteMenuItem(req, res, next) {
  try {
    const { id } = req.params;
    const { error } = await supabase.from("menu_items").delete().eq("id", id);
    if (error) throw error;
    return res.status(200).json(successResponse({ id }));
  } catch (error) {
    return next(error);
  }
}
