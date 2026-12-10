import mongoose from "mongoose";

const statuses = ["Applied", "Shortlisted", "Interview", "Rejected", "Selected"];
const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  status: { type: String, enum: statuses, default: "Applied" },
  location: { type: String, trim: true, maxlength: 100, default: "" },
  jobType: { type: String, enum: ["Full-time", "Internship", "Part-time", "Contract", "Other"], default: "Internship" },
  jobUrl: { type: String, trim: true, default: "" },
  appliedDate: { type: Date, default: Date.now },
  interviewDate: { type: Date, default: null },
  notes: { type: String, trim: true, maxlength: 2000, default: "" }
}, { timestamps: true });

applicationSchema.index({ user: 1, createdAt: -1 });
export { statuses };
export default mongoose.model("Application", applicationSchema);
