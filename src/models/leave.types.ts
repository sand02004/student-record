
import { Document, Types } from "mongoose";
import { AttendanceDocument } from "./attendance.types";

export interface LeaveDocument extends Document {
  student: Types.ObjectId;
  attendance: Types.ObjectId | AttendanceDocument;
  status: "pending" | "approved" | "rejected";
  reason?: string;
  reviewedBy?: Types.ObjectId;
}
