// routes/leave.routes.ts
import { Router } from "express";
import { LeaveController } from "../controllers/leave";
import { authMiddleware } from "../middlewares/authMiddleware";
import { roleMiddleware } from "../middlewares/roleMiddleware";

const router = Router();

// Student routes
router.post("/request", authMiddleware, roleMiddleware("student"), LeaveController.request);
router.get("/my-leaves", authMiddleware, roleMiddleware("student"), LeaveController.myLeaves);

// Admin routes
router.get("/pending", authMiddleware, roleMiddleware("admin"), LeaveController.pendingLeaves);
router.patch("/approve/:id", authMiddleware, roleMiddleware("admin"), LeaveController.approve);
router.patch("/reject/:id", authMiddleware, roleMiddleware("admin"), LeaveController.reject);

export default router;
