import { Router } from "express";
import {
  createMenuItem,
  deleteMenuItem,
  getAllMenuItems,
  updateMenuItem
} from "../controllers/menuController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = Router();

router.get("/", getAllMenuItems);
router.post("/", authMiddleware, roleMiddleware(["admin"]), createMenuItem);
router.put("/:id", authMiddleware, roleMiddleware(["admin"]), updateMenuItem);
router.delete("/:id", authMiddleware, roleMiddleware(["admin"]), deleteMenuItem);

export default router;
