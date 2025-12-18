// models/leave.model.ts
import { Schema, model } from "mongoose";

const leaveSchema = new Schema(
  {
    student: { type: Schema.Types.ObjectId, ref: "User", required: true },
    attendance: { type: Schema.Types.ObjectId, ref: "Attendance", required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    },
    reason: { type: String },
    reviewedBy: { type: Schema.Types.ObjectId, ref: "User" } // admin who approved/rejected
  },
  { timestamps: true }
);

export default model("Leave", leaveSchema);
