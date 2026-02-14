import { Router } from "express";
import { getInventory, updateInventory } from "../controllers/inventoryController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = Router();

router.get("/", authMiddleware, roleMiddleware(["admin", "staff"]), getInventory);
router.put("/:id", authMiddleware, roleMiddleware(["admin", "staff"]), updateInventory);

export default router;
