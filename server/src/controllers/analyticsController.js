import { fetchDailySales, fetchTopItems } from "../services/analyticsService.js";
import { successResponse } from "../utils/responseFormatter.js";

export async function getDailySales(_req, res, next) {
  try {
    const data = await fetchDailySales();
    return res.status(200).json(successResponse(data));
  } catch (error) {
    return next(error);
  }
}

export async function getTopItems(_req, res, next) {
  try {
    const data = await fetchTopItems();
    return res.status(200).json(successResponse(data));
  } catch (error) {
    return next(error);
  }
}
