import { Router } from "express";
import {
  createOrder,
  getAllOrders,
  updateOrderStatus
} from "../controllers/orderController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = Router();

router.get("/", authMiddleware, roleMiddleware(["admin", "staff"]), getAllOrders);
router.post("/", authMiddleware, createOrder);
router.put("/:id/status", authMiddleware, roleMiddleware(["admin", "staff"]), updateOrderStatus);

export default router;
