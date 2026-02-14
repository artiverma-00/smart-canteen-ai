import { Router } from "express";
import {
  analyzeWasteController,
  optimizeMenuController,
  predictDemandController
} from "../controllers/aiController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = Router();

router.post("/predict-demand", authMiddleware, roleMiddleware(["admin", "staff"]), predictDemandController);
router.post("/waste-analysis", authMiddleware, roleMiddleware(["admin", "staff"]), analyzeWasteController);
router.post("/optimize-menu", authMiddleware, roleMiddleware(["admin", "staff"]), optimizeMenuController);

export default router;
