const winston = require("winston");
const config = require("./config");

// Handle Error Objects .
const enumerateErrorFormat = winston.format((info) => {
  if (info instanceof Error) {
    Object.assign(info, {
      message: info.stack,
    });
  }

  return info;
});

// Create Logger.
const logger = winston.createLogger({
 // Add debug Into development Just.
    level: config.app.env === "development" ? "debug" : "info",

  format: winston.format.combine(
    enumerateErrorFormat(),

    winston.format.timestamp({
      format: "YYYY-MM-DD HH:mm:ss",
    }),

    config.app.env === "development"
      ? winston.format.colorize()
      : winston.format.uncolorize(),
// To Make The Dynamic Names More Easy.
    winston.format.splat(),

    winston.format.printf(
      ({ timestamp, level, message }) =>
        `${timestamp} [${level}] : ${message}`
    )
  ),

  transports: [
  // Add The Errors To the Console.
    new winston.transports.Console({
      stderrLevels: ["error"],
    }),
// And To The error.log.
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
    }),
// Add Every Thing Into combined.log
    new winston.transports.File({
      filename: "logs/combined.log",
    }),
  ],
});

module.exports = logger;