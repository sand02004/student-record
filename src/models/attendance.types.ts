// types/attendance.types.ts
import { Document, Types } from "mongoose";

export interface AttendanceDocument extends Document {
  student: Types.ObjectId;
  date: Date;
  status: "present" | "absent" | "excused";
  leaveRequested: boolean;
  approvedByAdmin: boolean;
}
