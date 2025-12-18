
import { Response } from "express";
import { AttendanceService } from "../services/attendance.service";
import { AuthRequestInterface } from "../middlewares/authMiddleware";

export class AttendanceController {
  // Mark attendance
  static async mark(req: AuthRequestInterface, res: Response) {
    const { studentId, date } = req.body;
    const attendance = await AttendanceService.markAttendance(studentId, date);
    res.status(201).json(attendance);
  }

  // Get logged-in student's attendance
  static async myAttendance(req: AuthRequestInterface, res: Response) {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const attendance = await AttendanceService.getStudentAttendance(req.user.sub);
    res.json(attendance);
  }

  // Request leave for a specific attendance
  static async requestLeave(req: AuthRequestInterface, res: Response) {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const attendance = await AttendanceService.requestLeave(req.params.id);
    res.json(attendance);
  }

  // Approve leave (admin)
  static async approveLeave(req: AuthRequestInterface, res: Response) {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const attendance = await AttendanceService.approveLeave(req.params.id);
    res.json(attendance);
  }
}
