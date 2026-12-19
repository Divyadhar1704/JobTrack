function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const statusCode =
    error.statusCode ||
    error.status ||
    (error.code === 11000
      ? 409
      : error.name === "ValidationError" || error.name === "CastError"
        ? 400
        : 500);

  if (statusCode >= 500) {
    console.error(error);
  }

  res.status(statusCode).json({
    message:
      statusCode >= 500
        ? "An unexpected server error occurred."
        : statusCode === 409
          ? "This job application conflicts with an existing record."
          : error.message,
    ...(error.details ? { errors: error.details } : {}),
  });
}

module.exports = errorHandler;
