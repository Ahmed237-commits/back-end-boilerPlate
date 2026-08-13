// Add The Environment.
const mongoose = require("mongoose");
const { roles } = require("../../config/roles");
const { toJSON, paginate } = require("../../plugins");
// Add The Schema.
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      private: true,
      select: false,
    },

    role: {
      type: String,
      enum: roles,
      default: "user",
    },

    isEmailVerified: {
      type: Boolean,
      default: false,
    },

    avatar: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);
// Add Plugins To The Schema.
userSchema.plugin(toJSON);
userSchema.plugin(paginate);

// Add It To The Model.
const User = mongoose.model("User", userSchema);

module.exports = User;