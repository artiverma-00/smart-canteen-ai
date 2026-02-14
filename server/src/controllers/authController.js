import { supabase } from "../config/supabaseClient.js";
import { successResponse } from "../utils/responseFormatter.js";

export async function getProfile(req, res, next) {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", req.user.id)
      .single();

    if (error) throw error;

    return res.status(200).json(successResponse(data));
  } catch (error) {
    return next(error);
  }
}
