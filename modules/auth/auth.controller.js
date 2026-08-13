const httpStatus = require("http-status");

const catchAsync = require("../../utils/catchAsync");

const authService = require("./auth.service");


const register = catchAsync(async (req, res) => {
  const result = await authService.registerUser(req.body);

  res.status(httpStatus.status.CREATED).json(result);
});
const verifyEmail = async (req, res) => {
  const user = await authService.verifyEmail(
    req.query.token
  );

  res.status(httpStatus.status.OK).json({
    success: true,
    message: "Email verified successfully",
    data: user,
  });
};

const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  const result = await authService.loginUser(email, password);

  res.status(httpStatus.status.OK).json(result);
});


const logout = catchAsync(async (req, res) => {
  const { refreshToken } = req.body;

  await authService.logout(refreshToken);

  res.status(httpStatus.status.NO_CONTENT).send();
});

const forgotPassword = catchAsync(async (req, res) => {
  await authService.forgotPassword(req.body.email);

  res.status(httpStatus.status.OK).json({
    success: true,
    message: "If this email exists, a reset link has been sent",
  });
});


const resetPassword = catchAsync(async (req, res) => {
  await authService.resetPassword(
    req.body.token,
    req.body.password
  );

  res.status(httpStatus.status.OK).json({
    success: true,
    message: "Password reset successfully",
  });
});
const refreshTokens = catchAsync(async (req, res) => {
  const { refreshToken } = req.body;

  const tokens = await authService.refreshAuth(refreshToken);

  res.status(httpStatus.status.OK).json(tokens);
});


module.exports = {
  register,
  login,
  logout,
  refreshTokens,
  verifyEmail,
  forgotPassword,
  resetPassword,
};