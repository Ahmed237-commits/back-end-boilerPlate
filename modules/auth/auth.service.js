const bcrypt = require("bcryptjs");
const httpStatus = require("http-status");

const ApiError = require("../../utils/ApiError");

const { config, mail } = require("../../config");

const userService = require("../user/user.service");
const tokenService = require("../token/token.service");
const TokenType = require("../token/token.types");

// Send Verification Email
const sendVerificationEmail = async (user) => {
  const verifyToken =
    tokenService.generateVerifyEmailToken(user.id);

  const verifyUrl =
    `${config.frontend.url}/verify-email?token=${verifyToken}`;

  await mail.sendEmail({
    to: user.email,
    subject: "Verify Email",
    text: `Click here to verify your email: ${verifyUrl}`,
});
};

// Register User
const registerUser = async (userBody) => {
  const user = await userService.createUser(userBody);

  const tokens =
    await tokenService.generateAuthTokens(user);

  await sendVerificationEmail(user);

  return {
    user,
    tokens,
  };
};

// Login User
const loginUser = async (email, password) => {
  const user = await userService.getUserByEmail(email);

  if (!user) {
    throw new ApiError(
      httpStatus.status.UNAUTHORIZED,
      "Incorrect email or password"
    );
  }

  const isPasswordMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordMatch) {
    throw new ApiError(
      httpStatus.status.UNAUTHORIZED,
      "Incorrect email or password"
    );
  }

  const tokens =
    await tokenService.generateAuthTokens(user);

  return {
    user,
    tokens,
  };
};

// Logout
const logout = async (refreshToken) => {
  await tokenService.deleteToken(refreshToken);
};

// Refresh Authentication
const refreshAuth = async (refreshToken) => {
  const tokenDoc =
    await tokenService.findToken(refreshToken);

  if (!tokenDoc) {
    throw new ApiError(
      httpStatus.status.UNAUTHORIZED,
      "Invalid refresh token"
    );
  }

  if (tokenDoc.expires < new Date()) {
    throw new ApiError(
      httpStatus.status.UNAUTHORIZED,
      "Refresh token expired"
    );
  }

  const user =
    await userService.getUserById(tokenDoc.user);

  if (!user) {
    throw new ApiError(
      httpStatus.status.UNAUTHORIZED,
      "User not found"
    );
  }

  await tokenService.deleteToken(refreshToken);

  return tokenService.generateAuthTokens(user);
};

// Verify Email
const verifyEmail = async (verifyToken) => {
  let payload;

  try {
    payload =
      tokenService.verifyVerifyEmailToken(verifyToken);
  } catch (error) {
    throw new ApiError(
      httpStatus.status.UNAUTHORIZED,
      "Invalid or expired verification token"
    );
  }

  if (payload.type !== TokenType.VERIFY_EMAIL) {
    throw new ApiError(
      httpStatus.status.UNAUTHORIZED,
      "Invalid verification token"
    );
  }

  const user =
    await userService.getUserById(payload.sub);

  if (!user) {
    throw new ApiError(
      httpStatus.status.UNAUTHORIZED,
      "User not found"
    );
  }

  if (user.isEmailVerified) {
    return user;
  }

  user.isEmailVerified = true;

  await user.save();

  return user;
};
const forgotPassword = async (email) => {
  const user = await userService.getUserByEmail(email);

  if (!user) {
    return;
  }

  const resetToken =
    await tokenService.generateResetPasswordToken(user.id);

  const resetUrl =
    `${config.frontend.url}/reset-password?token=${resetToken}`;

  await mail.sendEmail({
    to: user.email,
    subject: "Reset Password",
    text: `Click here to reset your password: ${resetUrl}`,
  });
};
const resetPassword = async (resetToken, newPassword) => {
 let payload;

try {
  payload = tokenService.verifyResetPasswordToken(resetToken);
} catch (error) {
  console.log("========== RESET TOKEN ERROR ==========");
  console.log("name:", error.name);
  console.log("message:", error.message);
  console.log("=======================================");

  throw new ApiError(
    httpStatus.status.UNAUTHORIZED,
    "Invalid or expired reset token"
  );
}

  if (payload.type !== TokenType.RESET_PASSWORD) {
    throw new ApiError(
      httpStatus.status.UNAUTHORIZED,
      "Invalid reset token"
    );
  }

  const user = await userService.getUserById(payload.sub);

  if (!user) {
    throw new ApiError(
      httpStatus.status.UNAUTHORIZED,
      "User not found"
    );
  }

  user.password = await bcrypt.hash(
    newPassword,
    12
  );

  await user.save();

  // Invalidate existing refresh tokens
  await tokenService.deleteTokensByUser(user.id);
};
module.exports = {
  registerUser,
  loginUser,
  logout,
  refreshAuth,
  sendVerificationEmail,
  verifyEmail,
  forgotPassword,
  resetPassword,
};