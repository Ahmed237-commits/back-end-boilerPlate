const winston = require("winston");
const config = require("./config");

// Handle Error Objects.
const enumerateErrorFormat = winston.format((info) => {
  if (info instanceof Error) {
    Object.assign(info, {
      message: info.stack,
    });
  }

  return info;
});

// Create Logger.
const transports = [
  // Add errors to the console.
  new winston.transports.Console({
    stderrLevels: ["error"],
  }),
];

// File logging only in development.
if (config.app.env === "development") {
  // Add errors to error.log.
  transports.push(
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
    })
  );

  // Add everything to combined.log.
  transports.push(
    new winston.transports.File({
      filename: "logs/combined.log",
    })
  );
}

const logger = winston.createLogger({
  // Debug only in development.
  level: config.app.env === "development" ? "debug" : "info",

  format: winston.format.combine(
    enumerateErrorFormat(),

    winston.format.timestamp({
      format: "YYYY-MM-DD HH:mm:ss",
    }),

    config.app.env === "development"
      ? winston.format.colorize()
      : winston.format.uncolorize(),

    // To make dynamic names easier.
    winston.format.splat(),

    winston.format.printf(
      ({ timestamp, level, message }) =>
        `${timestamp} [${level}] : ${message}`
    )
  ),

  transports,
});

module.exports = logger;