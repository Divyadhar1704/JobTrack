const { body, param, query, validationResult } = require("express-validator");
const { JOB_STATUSES, JOB_TYPES } = require("../models/Job");

const BODY_FIELDS = [
  "company",
  "role",
  "location",
  "jobType",
  "salary",
  "appliedDate",
  "status",
  "website",
  "description",
  "notes",
  "interviewDate",
];
const SORT_FIELDS = ["company", "role", "appliedDate", "status", "createdAt"];

function rejectUnknownBodyFields(req, res, next) {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "Request body must be a JSON object." });
  }

  const unexpected = Object.keys(req.body).filter((field) => !BODY_FIELDS.includes(field));
  if (unexpected.length) {
    return res.status(400).json({
      message: "Request contains unsupported fields.",
      errors: unexpected.map((field) => ({ field, message: "Field is not allowed." })),
    });
  }

  next();
}

function validateRequest(req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return res.status(400).json({
      message: "Request validation failed.",
      errors: result.array().map(({ path, msg }) => ({ field: path, message: msg })),
    });
  }
  next();
}

function textField(field, maxLength) {
  return body(field)
    .optional({ values: "falsy" })
    .isString()
    .withMessage(`${field} must be a string.`)
    .bail()
    .trim()
    .isLength({ max: maxLength })
    .withMessage(`${field} must be ${maxLength} characters or fewer.`);
}

function jobBodyValidation({ partial = false } = {}) {
  const fields = [
    body("company")
      .if((value) => !partial || value !== undefined)
      .isString()
      .withMessage("Company is required and must be a string.")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Company is required.")
      .bail()
      .isLength({ max: 150 })
      .withMessage("Company must be 150 characters or fewer."),
    body("role")
      .if((value) => !partial || value !== undefined)
      .isString()
      .withMessage("Role is required and must be a string.")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Role is required.")
      .bail()
      .isLength({ max: 150 })
      .withMessage("Role must be 150 characters or fewer."),
    textField("location", 150),
    body("jobType").optional({ values: "falsy" }).isIn(JOB_TYPES).withMessage("Job type is invalid."),
    textField("salary", 100),
    body("appliedDate")
      .optional({ values: "falsy" })
      .isISO8601()
      .withMessage("Application date must be a valid ISO date.")
      .bail()
      .toDate(),
    body("status").optional({ values: "falsy" }).isIn(JOB_STATUSES).withMessage("Status is invalid."),
    body("website")
      .optional({ values: "falsy" })
      .isString()
      .withMessage("Website must be a URL.")
      .bail()
      .trim()
      .isURL({ protocols: ["http", "https"], require_protocol: true })
      .withMessage("Website must be a valid http or https URL."),
    textField("description", 5000),
    textField("notes", 5000),
    body("interviewDate")
      .optional({ values: "falsy" })
      .isISO8601()
      .withMessage("Interview date must be a valid ISO date.")
      .bail()
      .toDate(),
  ];

  if (partial) {
    fields.unshift(
      body().custom((value) => {
        if (!BODY_FIELDS.some((field) => Object.hasOwn(value, field))) {
          throw new Error("Provide at least one field to update.");
        }
        return true;
      }),
    );
  }

  return [rejectUnknownBodyFields, ...fields, validateRequest];
}

const validateId = [param("id").isMongoId().withMessage("Job ID must be a valid MongoDB ID."), validateRequest];
const validateListQuery = [
  query("q").optional().isString().withMessage("Search query must be a string.").bail().isLength({ max: 100 }),
  query("status").optional().isIn(JOB_STATUSES).withMessage("Status filter is invalid."),
  query("sortBy").optional().isIn(SORT_FIELDS).withMessage("Sort field is invalid."),
  query("order").optional().isIn(["asc", "desc"]).withMessage("Sort order must be asc or desc."),
  validateRequest,
];

module.exports = { jobBodyValidation, validateId, validateListQuery };
