const express = require("express");
const userRoutes = require("../modules/user/user.routes");
const authRoutes = require("../modules/auth/auth.route");

const router = express.Router();

router.use("/users", userRoutes);
router.use("/auth", authRoutes);

module.exports = router;