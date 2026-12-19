const cors = require("cors");
const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const notFound = require("./middleware/notFound");
const createJobRouter = require("./routes/jobRoutes");

function createApp({ JobModel } = {}) {
  const app = express();
  const allowedOrigins = new Set(
    [
      "https://jobtrack-frontend-chmv.onrender.com",
      "http://localhost:5173",
      process.env.CLIENT_URL,
    ].filter(Boolean),
  );

  app.use(
    cors({
      origin(origin, callback) {
        callback(null, !origin || allowedOrigins.has(origin));
      },
    }),
  );
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "jobtrack-api" });
  });

  app.use("/api/jobs", createJobRouter(JobModel));
  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
