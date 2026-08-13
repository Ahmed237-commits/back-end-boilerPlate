const express = require("express");
const userController = require("./user.controller");
const auth = require("../../middlewares/auth");
const authorize = require("../../middlewares/authorize");
const router = express.Router();
const validate = require("../../middlewares/validate");
const userValidation = require("./user.validation");

router.post(
  "/",
  validate(userValidation.createUser),
  auth(),
  authorize("user.create"),
  userController.createUser
);
router.get(
  "/",
  validate(userValidation.queryUsers),
  auth(),
  authorize("user.read"),
  userController.queryUsers
);

router.get(
  "/:userId",
  validate(userValidation.getUser),
  auth(),
  authorize("user.read"),
  userController.getUser
);

router.patch(
  "/:userId",
  validate(userValidation.updateUser),
  auth(),
  authorize("user.update"),
  userController.updateUser
);

router.delete(
  "/:userId",
  validate(userValidation.deleteUser),
  auth(),
  authorize("user.delete"),
  userController.deleteUser
);

module.exports = router;