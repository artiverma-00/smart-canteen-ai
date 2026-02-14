import { Router } from "express";
import { getDailySales, getTopItems } from "../controllers/analyticsController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = Router();

router.get("/daily-sales", authMiddleware, roleMiddleware(["admin", "staff"]), getDailySales);
router.get("/top-items", authMiddleware, roleMiddleware(["admin", "staff"]), getTopItems);

export default router;
