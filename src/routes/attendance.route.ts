// routes/attendance.routes.ts
import { Router } from "express";
import { AttendanceController } from "../controllers/attendance.controller";
import { authMiddleware } from "../middlewares/authMiddleware";
import { roleMiddleware } from "../middlewares/roleMiddleware";

const router = Router();

router.post(
  "/mark",
  authMiddleware,
  roleMiddleware("admin"),
  AttendanceController.mark
);

router.get(
  "/me",
  authMiddleware,
  roleMiddleware("student"),
  AttendanceController.myAttendance
);

router.patch(
  "/request-leave/:id",
  authMiddleware,
  roleMiddleware("student"),
  AttendanceController.requestLeave
);

router.patch(
  "/approve/:id",
  authMiddleware,
  roleMiddleware("admin"),
  AttendanceController.approveLeave
);

export default router;
