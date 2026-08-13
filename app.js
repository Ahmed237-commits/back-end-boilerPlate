const express = require("express");
const corsMiddleware = require('./config/cors');
const helmetMiddleware = require('./config/helmet');
const morgan = require("morgan");
const { swaggerUi, swaggerSpec } = require("./config/swagger");
const routes = require("./routes");
const { notFound, errorHandler } = require("./middlewares/error");
const passport = require("passport");
const { globalLimiter } = require("./config/rateLimiter");
const app = express();
app.use(passport.initialize());

// Parse Body
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));
// Security
app.use(corsMiddleware);
app.use(helmetMiddleware);
app.use(globalLimiter);
// Logger
app.use(morgan("dev"));

// Swagger
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use("/api/v1", routes);

// Not Found
app.use(notFound);

// Error Handler
app.use(errorHandler);
// Health Check Endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
  });
});
module.exports = app;