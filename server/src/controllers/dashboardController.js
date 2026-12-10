import Application from "../models/Application.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const summary = asyncHandler(async (req, res) => {
  const [total, grouped, upcomingInterviews] = await Promise.all([
    Application.countDocuments({ user: req.user._id }),
    Application.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]),
    Application.find({
      user: req.user._id, interviewDate: { $gte: new Date() }, status: "Interview"
    }).sort({ interviewDate: 1 }).limit(5).select("company role interviewDate")
  ]);
  const byStatus = Object.fromEntries(grouped.map(item => [item._id, item.count]));
  res.json({
    total,
    byStatus: {
      Applied: byStatus.Applied || 0,
      Shortlisted: byStatus.Shortlisted || 0,
      Interview: byStatus.Interview || 0,
      Rejected: byStatus.Rejected || 0,
      Selected: byStatus.Selected || 0
    },
    upcomingInterviews
  });
});
