import { supabase, hasSupabaseConfig } from "../config/supabaseClient.js";
import { errorResponse } from "../utils/responseFormatter.js";

export function roleMiddleware(allowedRoles = []) {
  return async (req, res, next) => {
    try {
      if (!req.user?.id) {
        return res.status(401).json(errorResponse("Unauthorized request."));
      }

      if (!hasSupabaseConfig || !supabase) {
        return res.status(500).json(errorResponse("Supabase is not configured."));
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", req.user.id)
        .single();

      const role = String(data?.role || req.user?.user_metadata?.role || "student").toLowerCase();

      if (error && !data?.role) {
        return res.status(403).json(errorResponse("Unable to validate role."));
      }

      if (!allowedRoles.includes(role)) {
        return res.status(403).json(errorResponse("Access denied for this role."));
      }

      req.userRole = role;
      return next();
    } catch (error) {
      return next(error);
    }
  };
}
