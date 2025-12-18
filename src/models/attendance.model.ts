import { Schema, model } from "mongoose";

const attendanceSchema = new Schema(
  {
    student: { type: Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: Date, required: true },
    status: {
      type: String,
      enum: ["present", "absent", "excused"],
      default: "absent"
    },
    leaveRequested: { type: Boolean, default: false },
    approvedByAdmin: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default model("Attendance", attendanceSchema);
