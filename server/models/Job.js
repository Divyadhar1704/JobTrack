const mongoose = require("mongoose");

const JOB_STATUSES = ["Applied", "Interview", "Offer", "Rejected", "Withdrawn"];
const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship", "Temporary", "Other"];

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company is required."],
      trim: true,
      maxlength: [150, "Company must be 150 characters or fewer."],
    },
    role: {
      type: String,
      required: [true, "Role is required."],
      trim: true,
      maxlength: [150, "Role must be 150 characters or fewer."],
    },
    location: {
      type: String,
      trim: true,
      maxlength: [150, "Location must be 150 characters or fewer."],
    },
    jobType: {
      type: String,
      enum: JOB_TYPES,
      default: "Other",
    },
    salary: {
      type: String,
      trim: true,
      maxlength: [100, "Salary must be 100 characters or fewer."],
    },
    appliedDate: {
      type: Date,
      required: true,
      default: Date.now,
    },
    status: {
      type: String,
      enum: JOB_STATUSES,
      default: "Applied",
    },
    website: {
      type: String,
      trim: true,
      maxlength: [2048, "Website URL must be 2048 characters or fewer."],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [5000, "Description must be 5000 characters or fewer."],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [5000, "Notes must be 5000 characters or fewer."],
    },
    interviewDate: {
      type: Date,
    },
  },
  { timestamps: true },
);

jobSchema.index({ status: 1, appliedDate: -1 });
jobSchema.index({ company: 1 });

const Job = mongoose.models.Job || mongoose.model("Job", jobSchema);

module.exports = Job;
module.exports.JOB_STATUSES = JOB_STATUSES;
module.exports.JOB_TYPES = JOB_TYPES;
