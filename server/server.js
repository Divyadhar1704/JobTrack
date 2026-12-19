require("dotenv").config();

const createApp = require("./app");
const connectDB = require("./config/db");

async function startServer() {
  await connectDB();

  const app = createApp();
  const port = Number(process.env.PORT) || 5000;

  return app.listen(port, () => {
    console.log(`JobTrack API listening on port ${port}.`);
  });
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error(`JobTrack API could not start: ${error.message}`);
    process.exitCode = 1;
  });
}

module.exports = startServer;
