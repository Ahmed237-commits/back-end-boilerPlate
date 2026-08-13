// src/config/config.js

const path = require("path");
const dotenv = require("dotenv");
const { z } = require("zod");
// Load Environment Variables
dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});
// Environment Schema
const envSchema = z.object({
  // App
  NODE_ENV: z.enum(["development", "production", "test"]),
  PORT: z.coerce.number().default(8000),
  // Database
  MONGODB_URI: z.string().min(1),

  // JWT
  ACCESS_TOKEN_SECRET: z.string().min(1),
  ACCESS_TOKEN_EXPIRES_IN: z.string(),

  REFRESH_TOKEN_SECRET: z.string().min(1),
  REFRESH_TOKEN_EXPIRES_IN: z.string(),

  RESET_PASSWORD_TOKEN_SECRET: z.string().min(1),
  RESET_PASSWORD_TOKEN_EXPIRES_IN: z.string(),

  VERIFY_EMAIL_TOKEN_SECRET: z.string().min(1),
  VERIFY_EMAIL_TOKEN_EXPIRES_IN: z.string(),

  // SMTP
  SMTP_HOST: z.string(),
  SMTP_PORT: z.coerce.number(),
  SMTP_SECURE: z.enum(["true", "false"]).transform((v) => v === "true"),

  SMTP_USER: z.string().email(),
  SMTP_PASS: z.string(),
  EMAIL_FROM: z.string().email(),

  // Admin
  ADMIN_EMAIL: z.string().email(),
  ADMIN_PASSWORD: z.string().min(8),
  // AI
  GEMINI_API_KEY: z.string(),

  // Webhooks
  ACTIVEPIECES_WEBHOOK_URL: z.string().url(),

  // Frontend
  FRONTEND_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string(),
});
// Validate Environment
const env = envSchema.parse(process.env);

// Application Configuration
const config = {
  app: {
    env: env.NODE_ENV,
    port: env.PORT,
  },

  database: {
    mongo: {
      uri: env.MONGODB_URI,
    },
  },

  jwt: {
    access: {
      secret: env.ACCESS_TOKEN_SECRET,
      expiresIn: env.ACCESS_TOKEN_EXPIRES_IN,
    },

    refresh: {
      secret: env.REFRESH_TOKEN_SECRET,
      expiresIn: env.REFRESH_TOKEN_EXPIRES_IN,
    },

    resetPassword: {
      secret: env.RESET_PASSWORD_TOKEN_SECRET,
      expiresIn: env.RESET_PASSWORD_TOKEN_EXPIRES_IN,
    },

    verifyEmail: {
      secret: env.VERIFY_EMAIL_TOKEN_SECRET,
      expiresIn: env.VERIFY_EMAIL_TOKEN_EXPIRES_IN,
    },
  },

  smtp: {
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
    from: env.EMAIL_FROM,
  },

  admin: {
    email: env.ADMIN_EMAIL,
      password: env.ADMIN_PASSWORD,
      
  },

  gemini: {
    apiKey: env.GEMINI_API_KEY,
  },

  webhooks: {
    activePieces: env.ACTIVEPIECES_WEBHOOK_URL,
  },

  frontend: {
    url: env.FRONTEND_URL,
    nextAuthSecret: env.NEXTAUTH_SECRET,
  },
};

// Export
module.exports = Object.freeze(config);