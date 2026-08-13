const express = require("express");

const validate = require("../../middlewares/validate");

const authController = require("./auth.controller");
const authValidation = require("./auth.validation");
const auth = require("../../middlewares/auth");
const authorize = require("../../middlewares/authorize");

const { authLimiter } = require("../../config/rateLimiter");

const router = express.Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     description: Create a new user account and send a verification email.
 *     tags:
 *       - Authentication
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: Ahmed
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ahmed@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *                 example: Password123
 *
 *     responses:
 *       201:
 *         description: User registered successfully
 *
 *       400:
 *         description: Validation error
 *
 *       409:
 *         description: Email already exists
 */
router.post(
  "/register",
  authLimiter,
  validate(authValidation.register),
  authController.register
);

router.post(
  "/login",
  authLimiter,
  validate(authValidation.login),
  authController.login
);

router.post(
  "/logout",
  auth(),
  authorize("user.delete"),
  validate(authValidation.logout),
  authController.logout
);

router.post(
  "/refresh-tokens",
  authLimiter,
  validate(authValidation.refreshTokens),
  authController.refreshTokens
);

// Forgot Password
router.post(
  "/forgot-password",
  authLimiter,
  validate(authValidation.forgotPassword),
  authController.forgotPassword
);

// Reset Password
router.post(
  "/reset-password",
  authLimiter,
  validate(authValidation.resetPassword),
  authController.resetPassword
);

// Verify Email
router.get(
  "/verify-email",
  authLimiter,
  validate(authValidation.verifyEmail),
  authController.verifyEmail
);

module.exports = router;