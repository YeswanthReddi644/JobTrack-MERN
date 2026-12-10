import Application, { statuses } from "../models/Application.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const allowedFields = ["company", "role", "status", "location", "jobType", "jobUrl", "appliedDate", "interviewDate", "notes"];

function validatePayload(body) {
  if (body.status && !statuses.includes(body.status)) return "Invalid application status";
  if (body.company !== undefined && !String(body.company).trim()) return "Company is required";
  if (body.role !== undefined && !String(body.role).trim()) return "Role is required";
  if (body.jobUrl) {
    try { new URL(body.jobUrl); } catch { return "Job URL must be a valid URL"; }
  }
  return null;
}

export const listApplications = asyncHandler(async (req, res) => {
  const { search = "", status = "" } = req.query;
  const filter = { user: req.user._id };
  if (status && statuses.includes(status)) filter.status = status;
  if (search.trim()) {
    const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ company: regex }, { role: regex }, { location: regex }];
  }
  const applications = await Application.find(filter).sort({ createdAt: -1 });
  res.json({ count: applications.length, applications });
});

export const getApplication = asyncHandler(async (req, res) => {
  const application = await Application.findOne({ _id: req.params.id, user: req.user._id });
  if (!application) return res.status(404).json({ message: "Application not found" });
  res.json({ application });
});

export const createApplication = asyncHandler(async (req, res) => {
  const error = validatePayload(req.body);
  if (error) return res.status(400).json({ message: error });
  const data = Object.fromEntries(allowedFields.filter(k => req.body[k] !== undefined).map(k => [k, req.body[k]]));
  const application = await Application.create({ ...data, user: req.user._id });
  res.status(201).json({ application });
});

export const updateApplication = asyncHandler(async (req, res) => {
  const error = validatePayload(req.body);
  if (error) return res.status(400).json({ message: error });
  const data = Object.fromEntries(allowedFields.filter(k => req.body[k] !== undefined).map(k => [k, req.body[k]]));
  const application = await Application.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id }, data,
    { new: true, runValidators: true }
  );
  if (!application) return res.status(404).json({ message: "Application not found" });
  res.json({ application });
});

export const deleteApplication = asyncHandler(async (req, res) => {
  const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!application) return res.status(404).json({ message: "Application not found" });
  res.json({ message: "Application deleted successfully" });
});
