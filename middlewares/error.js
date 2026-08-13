const logger = require("../config/logger");
const config = require("../config/config");
const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
};

const errorHandler = (err, req, res, next) => {
  logger.error(err);

  const errorMessage =
    process.env.NODE_ENV === "production"
      ? "Internal Server Error"
      : err.message;

  res.status(err.statusCode || 500).json({
    success: false,
    message: errorMessage,
  });
};

module.exports = {
  notFound,
  errorHandler,
};