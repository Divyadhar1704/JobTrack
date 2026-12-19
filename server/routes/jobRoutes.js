const express = require("express");
const Job = require("../models/Job");
const asyncHandler = require("../middleware/asyncHandler");
const createJobController = require("../controllers/jobController");
const { jobBodyValidation, validateId, validateListQuery } = require("../middleware/validate");

function createJobRouter(JobModel = Job) {
  const router = express.Router();
  const controller = createJobController(JobModel);

  router.get("/stats", asyncHandler(controller.getStats));
  router.get("/", validateListQuery, asyncHandler(controller.getJobs));
  router.get("/:id", validateId, asyncHandler(controller.getJob));
  router.post("/", jobBodyValidation(), asyncHandler(controller.createJob));
  router.put("/:id", validateId, jobBodyValidation({ partial: true }), asyncHandler(controller.updateJob));
  router.delete("/:id", validateId, asyncHandler(controller.deleteJob));

  return router;
}

module.exports = createJobRouter;
