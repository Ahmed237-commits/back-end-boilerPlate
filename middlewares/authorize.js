const httpStatus = require("http-status");
const ApiError = require("../utils/ApiError");
const { roleRights } = require("../config/roles");

const authorize = (...requiredRights) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(
        new ApiError(
          httpStatus.status.UNAUTHORIZED,
          "Please authenticate"
        )
      );
    }

    const userRights = roleRights.get(req.user.role) || [];

    const hasRequiredRights = requiredRights.every((requiredRight) =>
      userRights.includes(requiredRight)
    );

    if (!hasRequiredRights) {
      return next(
        new ApiError(
          httpStatus.status.FORBIDDEN,
          "Forbidden"
        )
      );
    }

    next();
  };
};

module.exports = authorize;