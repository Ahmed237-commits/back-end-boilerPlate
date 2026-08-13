const bcrypt = require("bcryptjs");
const User = require("./user.model");
const ApiError = require("../../utils/ApiError");
const httpStatus = require("http-status");

const SALT_ROUNDS = 12;

const getUserByEmail = async (email) => {
  return User.findOne({ email });
};

const getUserById = async (id) => {
  return User.findById(id);
};

const createUser = async (userBody) => {
  const existingUser = await getUserByEmail(userBody.email);

  if (existingUser) {
    throw new ApiError(
      httpStatus.status.CONFLICT,
      "Email already exists"
    );
  }

  userBody.password = await bcrypt.hash(
    userBody.password,
    SALT_ROUNDS
  );

  return User.create(userBody);
};

const updateUserById = async (userId, userBody) => {
  const user = await getUserById(userId);

  if (!user) {
    throw new ApiError(
      httpStatus.status.NOT_FOUND,
      "User not found"
    );
  }

  if (userBody.email && user.email !== userBody.email) {
    const existingUser = await getUserByEmail(userBody.email);

    if (existingUser) {
      throw new ApiError(
        httpStatus.status.CONFLICT,
        "Email already exists"
      );
    }
  }

  if (userBody.password) {
    userBody.password = await bcrypt.hash(
      userBody.password,
      SALT_ROUNDS
    );
  }

  Object.assign(user, userBody);

  await user.save();

  return user;
};

const deleteUserById = async (userId) => {
  const user = await getUserById(userId);

  if (!user) {
    throw new ApiError(
      httpStatus.status.NOT_FOUND,
      "User not found"
    );
  }

  await user.deleteOne();

  return user;
};

const queryUsers = async (filter = {}, options = {}) => {
  return User.paginate(filter, options);
};

module.exports = {
  createUser,
  getUserByEmail,
  getUserById,
  updateUserById,
  deleteUserById,
  queryUsers,
};