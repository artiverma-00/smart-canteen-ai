import { listInventory, saveInventory } from "../services/inventoryService.js";
import { successResponse } from "../utils/responseFormatter.js";

export async function getInventory(_req, res, next) {
  try {
    const data = await listInventory();
    return res.status(200).json(successResponse(data));
  } catch (error) {
    return next(error);
  }
}

export async function updateInventory(req, res, next) {
  try {
    const { id } = req.params;
    const data = await saveInventory(id, req.body);
    return res.status(200).json(successResponse(data));
  } catch (error) {
    return next(error);
  }
}
