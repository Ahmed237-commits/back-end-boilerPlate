const crypto = require("crypto");

const Token = require("./token.model");
const TokenType = require("./token.types");

const {config} = require("../../config");
const {
  generateToken,
  verifyToken,
} = require("./token.utils");

const generateRefreshToken = () => {
  return crypto.randomBytes(32).toString("hex");
};


const saveToken = async ({
  token,
  userId,
  expires,
  type,
}) => {
  return Token.create({
    token,
    user: userId,
    expires,
    type,
  });
};


const generateAuthTokens = async (user) => {
 const accessToken = generateToken(
  {
    sub: user.id,
    type: TokenType.ACCESS,
  },
  config.jwt.access.secret,
  config.jwt.access.expiresIn
);


  const refreshToken = generateRefreshToken();


  await saveToken({
    token: refreshToken,
    userId: user.id,
    type: TokenType.REFRESH,
    expires: new Date(
      Date.now() +
      30 * 24 * 60 * 60 * 1000
    ),
  });


 return {
  access: {
    token: accessToken,
    expires: config.jwt.access.expiresIn,
  },

  refresh: {
    token: refreshToken,
    expires: config.jwt.refresh.expiresIn,
  },
};
};


const findToken = async (token) => {
  return Token.findOne({
    token,
    blacklisted: false,
  });
};


const deleteToken = async (token) => {
  return Token.deleteOne({
    token,
  });
};


const deleteTokensByUser = async (userId) => {
  return Token.deleteMany({
    user: userId,
  });
};
const generateResetPasswordToken = async (userId) => {
  const resetToken = generateToken(
    {
      sub: userId,
      type: TokenType.RESET_PASSWORD,
    },
    config.jwt.resetPassword.secret,
    config.jwt.resetPassword.expiresIn
  );

  return resetToken;
};
const verifyResetPasswordToken = (token) => {
  return verifyToken(
    token,
    config.jwt.resetPassword.secret
  );
};
const generateVerifyEmailToken = (userId) => {
  return generateToken(
    {
      sub: userId,
      type: TokenType.VERIFY_EMAIL,
    },
    config.jwt.verifyEmail.secret,
    config.jwt.verifyEmail.expiresIn
  );
};

const verifyVerifyEmailToken = (token) => {
  return verifyToken(
    token,
    config.jwt.verifyEmail.secret
  );
};
module.exports = {
  generateAuthTokens,
  saveToken,
  findToken,
  deleteToken,
  deleteTokensByUser,
  generateVerifyEmailToken,
  verifyVerifyEmailToken,
  generateResetPasswordToken,
  verifyResetPasswordToken,
};