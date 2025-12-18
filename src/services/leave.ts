import { Types } from "mongoose";
import Leave from "../models/leave";
import Attendance from "../models/attendance.model";
import { AttendanceDocument } from "../models/attendance.types";
import { LeaveDocument } from "../models/leave.types";
export class LeaveService {
  static async requestLeave(studentId: string, attendanceId: string, reason: string) {
    const attendance = await Attendance.findById(attendanceId) as AttendanceDocument;
    if (!attendance) throw new Error("Attendance not found");
    if (attendance.status !== "absent") throw new Error("Leave can only be requested if absent");

    const existingLeave = await Leave.findOne({ attendance: attendance._id });
    if (existingLeave) throw new Error("Leave already requested for this attendance");

    const leave = await Leave.create({
      student: new Types.ObjectId(studentId),
      attendance: new Types.ObjectId(attendanceId),
      reason,
      status: "pending"
    });

    return leave;
  }

  static async approveLeave(leaveId: string, adminId: string) {
    const leave = await Leave.findById(leaveId).populate("attendance") as LeaveDocument;
    if (!leave) throw new Error("Leave not found");
    if (leave.status !== "pending") throw new Error("Leave already processed");

    leave.status = "approved";
    leave.reviewedBy = new Types.ObjectId(adminId);
    await leave.save();

    // Update attendance to excused
    if (leave.attendance && "status" in leave.attendance) {
      const attendance = leave.attendance as AttendanceDocument;
      attendance.status = "excused";
      await attendance.save();
    }

    return leave;
  }

  static async rejectLeave(leaveId: string, adminId: string) {
    const leave = await Leave.findById(leaveId) as LeaveDocument;
    if (!leave) throw new Error("Leave not found");
    if (leave.status !== "pending") throw new Error("Leave already processed");

    leave.status = "rejected";
    leave.reviewedBy = new Types.ObjectId(adminId);
    await leave.save();

    return leave;
  }

  static async getStudentLeaves(studentId: string) {
    return Leave.find({ student: studentId }).populate("attendance");
  }

  static async getPendingLeaves() {
    return Leave.find({ status: "pending" }).populate("attendance student");
  }
}
