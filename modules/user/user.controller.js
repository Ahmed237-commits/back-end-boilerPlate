// Add The Environment.
const userService = require("./user.service");
const httpStatus = require("http-status");
const ApiError = require("../../utils/ApiError");
// Create The user.
const createUser = async (req, res) => {
  const userBody = req.body;

  const user = await userService.createUser(userBody);

  res.status(httpStatus.status.CREATED).json({
    success: true,
    message: "User created successfully",
    data: user,
  });
};
// Delete The user.
const deleteUser = async (req, res) => {
  const { userId } = req.params;

  const deletedUser = await userService.deleteUserById(userId);

  res.status(httpStatus.status.OK).json({
    success: true,
    message: "User deleted successfully",
    data: deletedUser,
  });
};
// Get the User. 
const getUser = async (req, res) => {
  const { userId } = req.params;

  const user = await userService.getUserById(userId);

  if (!user) {
    throw new ApiError(
      httpStatus.status.NOT_FOUND,
      "User not found"
    );
  }

  res.status(httpStatus.status.OK).json({
    success: true,
    message: "User found",
    data: user,
  });
};
const queryUsers = async (req, res) => {
  const {
    page,
    limit,
    sortBy,
    populate,
    name,
    email,
    role,
  } = req.query;

  const filter = {
    ...(name && { name }),
    ...(email && { email }),
    ...(role && { role }),
  };

  const options = {
    page,
    limit,
    sortBy,
    populate,
  };

  const result = await userService.queryUsers(
    filter,
    options
  );

  res.status(httpStatus.status.OK).json({
    success: true,
    message: "Users fetched successfully",
    data: result,
  });
};

// Update The User.
const updateUser = async (req, res) => {
  const { userId } = req.params;

  const updateUser = await userService.updateUserById(
    userId,
    req.body
  );

  res.status(httpStatus.status.OK).json({
    success: true,
    message: "User updated successfully",
    data: updateUser,
  });
};
module.exports = {
  createUser,
  deleteUser,
  getUser,
  queryUsers,
  updateUser
};