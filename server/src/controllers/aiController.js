import { supabase } from "../config/supabaseClient.js";
import { analyzeWaste, optimizeMenu, predictDemand } from "../services/geminiService.js";
import { successResponse } from "../utils/responseFormatter.js";

export async function predictDemandController(_req, res, next) {
  try {
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - 30);

    const { data, error } = await supabase
      .from("orders")
      .select("id, created_at, total_amount, status")
      .gte("created_at", fromDate.toISOString())
      .order("created_at", { ascending: true });

    if (error) throw error;

    const insights = await predictDemand(data || []);
    return res.status(200).json(successResponse(insights));
  } catch (error) {
    return next(error);
  }
}

export async function analyzeWasteController(req, res, next) {
  try {
    const wasteData = req.body?.wasteData || [];
    const insights = await analyzeWaste(wasteData);
    return res.status(200).json(successResponse(insights));
  } catch (error) {
    return next(error);
  }
}

export async function optimizeMenuController(req, res, next) {
  try {
    const menuData = req.body?.menuData || [];
    const insights = await optimizeMenu(menuData);
    return res.status(200).json(successResponse(insights));
  } catch (error) {
    return next(error);
  }
}
