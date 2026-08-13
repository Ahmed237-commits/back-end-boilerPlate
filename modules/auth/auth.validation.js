const { z } = require("zod");


const register = {
  body: z.object({
    name: z
      .string()
      .trim(),

    email: z
      .string()
      .email()
      .trim()
      .toLowerCase(),

    password: z
      .string()
      .min(8),
  }),
};
const forgotPassword = {
  body: z.object({
    email: z.string().email().trim().toLowerCase(),
  }),
};

const resetPassword = {
  body: z.object({
    token: z.string().trim().min(1),
    password: z.string().min(8),
  }),
};

const verifyEmail = {
  query: z.object({
    token: z.string().trim().min(1),
  }),
};
const login = {
  body: z.object({
    email: z
      .string()
      .email()
      .trim()
      .toLowerCase(),

    password: z
      .string()
      .min(8),
  }),
};


const refreshTokens = {
  body: z.object({
    refreshToken: z
      .string()
      .trim(),
  }),
};


const logout = {
  body: z.object({
    refreshToken: z
      .string()
      .trim(),
  }),
};


module.exports = {
  register,
  login,
  refreshTokens,
  logout,
  verifyEmail,
  forgotPassword,
  resetPassword,
};