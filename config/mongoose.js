require("colors");
const mongoose = require("mongoose");
const config = require("./config");
const logger = require("./logger");
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.database.mongo.uri)

    logger.info(
      `MongoDB Connected: ${conn.connection.host}`.cyan.underline
    );
  } catch (error) {
    logger.error(
      `Error: ${error.message}`.red.underline.bold
    );
    process.exit(1);
  }
};

module.exports = connectDB;