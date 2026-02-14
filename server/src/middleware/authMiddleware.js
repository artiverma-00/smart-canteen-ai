import { supabase, hasSupabaseConfig } from "../config/supabaseClient.js";
import { errorResponse } from "../utils/responseFormatter.js";

export async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";

    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json(errorResponse("Authorization token is required."));
    }

    if (!hasSupabaseConfig || !supabase) {
      return res.status(500).json(errorResponse("Supabase is not configured."));
    }

    const token = authHeader.replace("Bearer ", "").trim();
    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data?.user) {
      return res.status(401).json(errorResponse("Invalid or expired token."));
    }

    req.user = data.user;
    return next();
  } catch (error) {
    return next(error);
  }
}
