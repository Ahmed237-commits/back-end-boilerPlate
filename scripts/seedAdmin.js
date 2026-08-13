const bcrypt = require("bcryptjs");

const config = require("../config/config");
const connectDB = require("../config/mongoose");
const User = require("../modules/user/user.model");

const SALT_ROUNDS = 12;

const seedAdmin = async () => {
  try {
    await connectDB();

   const existingAdmin = await User.findOne({
  email: config.admin.email,
});

const hashedPassword = await bcrypt.hash(
  config.admin.password,
  SALT_ROUNDS
);

if (existingAdmin) {
  existingAdmin.password = hashedPassword;
  existingAdmin.role = "admin";
  existingAdmin.isEmailVerified = true;

  await existingAdmin.save();

  console.log("Admin updated successfully.");
  return;
}

    await User.create({
      name: "Admin",
      email: config.admin.email,
      password: hashedPassword,
      role: "admin",
      isEmailVerified: true,
    });

    console.log("Admin created successfully.");
  } catch (error) {
    console.error("Failed to seed admin:", error);
    process.exitCode = 1;
  } finally {
    process.exit();
  }
};

seedAdmin();