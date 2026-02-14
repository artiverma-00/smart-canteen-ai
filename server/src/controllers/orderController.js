import { supabase } from "../config/supabaseClient.js";
import { successResponse } from "../utils/responseFormatter.js";

export async function getAllOrders(_req, res, next) {
  try {
    const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return res.status(200).json(successResponse(data));
  } catch (error) {
    return next(error);
  }
}

export async function createOrder(req, res, next) {
  try {
    const payload = {
      user_id: req.user.id,
      status: req.body.status || "pending",
      total_amount: req.body.total_amount || 0,
      payment_status: req.body.payment_status || "unpaid"
    };

    const { data, error } = await supabase.from("orders").insert(payload).select().single();
    if (error) throw error;

    // TODO: Insert req.body.items into order_items table after schema finalization.
    return res.status(201).json(successResponse(data));
  } catch (error) {
    return next(error);
  }
}

export async function updateOrderStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const { data, error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return res.status(200).json(successResponse(data));
  } catch (error) {
    return next(error);
  }
}
