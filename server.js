const app = require("./app");
const config = require("./config/config");
const connectDB = require("./config/mongoose");
const logger = require("./config/logger");

connectDB();

app.listen(config.app.port, () => {
  logger.info(`Server running on port ${config.app.port}`);
});