// controllers/leave.controller.ts
import { Response } from "express";
import { LeaveService } from "../services/leave";
import { AuthRequestInterface } from "../middlewares/authMiddleware";

export class LeaveController {
  // Student requests leave
  static async request(req: AuthRequestInterface, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const studentId = req.user.sub;
      const { attendanceId, reason } = req.body;
      const leave = await LeaveService.requestLeave(studentId, attendanceId, reason);
      res.status(201).json(leave);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  // Admin approves leave
  static async approve(req: AuthRequestInterface, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const adminId = req.user.sub;
      const leaveId = req.params.id;
      const leave = await LeaveService.approveLeave(leaveId, adminId);
      res.json(leave);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  // Admin rejects leave
  static async reject(req: AuthRequestInterface, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const adminId = req.user.sub;
      const leaveId = req.params.id;
      const leave = await LeaveService.rejectLeave(leaveId, adminId);
      res.json(leave);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  // Get leaves of the logged-in student
  static async myLeaves(req: AuthRequestInterface, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const studentId = req.user.sub;
      const leaves = await LeaveService.getStudentLeaves(studentId);
      res.json(leaves);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  // Admin: get all pending leaves
  static async pendingLeaves(req: AuthRequestInterface, res: Response) {
    try {
      const leaves = await LeaveService.getPendingLeaves();
      res.json(leaves);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
