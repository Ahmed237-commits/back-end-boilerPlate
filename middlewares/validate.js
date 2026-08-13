const logger = require("../config/logger");
const ApiError = require("../utils/ApiError");
const httpStatus = require("http-status");

const validate = (schema) => {
  return (req, res, next) => {
    try {
      console.log("QUERY:", req.query);

      if (schema.body) {
        req.body = schema.body.parse(req.body);
      }

      if (schema.params) {
        req.params = schema.params.parse(req.params);
      }

      if (schema.query) {
        req.query = schema.query.parse(req.query);
      }

      next();
    } catch (error) {
      if (error.name === "ZodError") {
        return next(
          new ApiError(
            httpStatus.status.BAD_REQUEST,
            error.issues.map((issue) => issue.message).join(", ")
          )
        );
      }

      next(error);
    }
  };
};
module.exports = validate;