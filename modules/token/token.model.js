const mongoose = require("mongoose");
const { toJSON } = require("../../plugins");

const tokenSchema = mongoose.Schema(
  {
    token: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    type: {
      type: String,
      enum: [
        "refresh",
        "resetPassword",
        "verifyEmail",
      ],
      required: true,
    },

    expires: {
      type: Date,
      required: true,
    },

    blacklisted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

tokenSchema.plugin(toJSON);

const Token = mongoose.model("Token", tokenSchema);

module.exports = Token;