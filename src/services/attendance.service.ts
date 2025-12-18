
import Attendance from "../models/attendance.model";

export class AttendanceService {
  static async markAttendance(studentId: string, date: Date) {
    return Attendance.create({ student: studentId, date });
  }

  static async requestLeave(attendanceId: string) {
    return Attendance.findByIdAndUpdate(
      attendanceId,
      { leaveRequested: true },
      { new: true }
    );
  }

  static async approveLeave(attendanceId: string) {
    return Attendance.findByIdAndUpdate(
      attendanceId,
      {
        status: "excused",
        approvedByAdmin: true
      },
      { new: true }
    );
  }

  static async getStudentAttendance(studentId: string) {
    return Attendance.find({ student: studentId });
  }
}
