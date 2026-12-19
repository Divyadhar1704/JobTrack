const { JOB_STATUSES } = require("../models/Job");
const { matchedData } = require("express-validator");

const SORT_FIELDS = ["company", "role", "appliedDate", "status", "createdAt"];

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function createJobController(JobModel) {
  async function getJobs(req, res) {
    const filter = {};
    const { q = "", status, sortBy = "appliedDate", order = "desc" } = req.query;

    if (JOB_STATUSES.includes(status)) {
      filter.status = status;
    }

    if (q.trim()) {
      const expression = new RegExp(escapeRegex(q.trim()), "i");
      filter.$or = [{ company: expression }, { role: expression }, { location: expression }];
    }

    const sortField = SORT_FIELDS.includes(sortBy) ? sortBy : "appliedDate";
    const sortDirection = order === "asc" ? 1 : -1;
    const jobs = await JobModel.find(filter).sort({ [sortField]: sortDirection });

    res.json({ jobs });
  }

  async function getJob(req, res) {
    const job = await JobModel.findById(req.params.id);
    if (!job) {
      const error = new Error("Job application not found.");
      error.statusCode = 404;
      throw error;
    }
    res.json({ job });
  }

  async function createJob(req, res) {
    const job = await JobModel.create(matchedData(req, { locations: ["body"] }));
    res.status(201).json({ job });
  }

  async function updateJob(req, res) {
    const job = await JobModel.findByIdAndUpdate(
      req.params.id,
      matchedData(req, { locations: ["body"] }),
      {
        new: true,
        runValidators: true,
      },
    );
    if (!job) {
      const error = new Error("Job application not found.");
      error.statusCode = 404;
      throw error;
    }
    res.json({ job });
  }

  async function deleteJob(req, res) {
    const job = await JobModel.findByIdAndDelete(req.params.id);
    if (!job) {
      const error = new Error("Job application not found.");
      error.statusCode = 404;
      throw error;
    }
    res.status(204).end();
  }

  async function getStats(req, res) {
    const [total, groups] = await Promise.all([
      JobModel.countDocuments(),
      JobModel.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    ]);

    const byStatus = Object.fromEntries(JOB_STATUSES.map((status) => [status, 0]));
    for (const group of groups) {
      if (Object.hasOwn(byStatus, group._id)) {
        byStatus[group._id] = group.count;
      }
    }

    res.json({
      stats: {
        total,
        byStatus,
        interviews: byStatus.Interview,
        offers: byStatus.Offer,
      },
    });
  }

  return { getJobs, getJob, createJob, updateJob, deleteJob, getStats };
}

module.exports = createJobController;
module.exports.escapeRegex = escapeRegex;
