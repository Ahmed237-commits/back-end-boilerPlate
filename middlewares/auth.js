const passport = require("passport");

const auth = () => {
  return (req, res, next) => {
    passport.authenticate(
      "jwt",
      { session: false },
      (err, user, info) => {
        if (err) {
          return next(err);
        }

        if (!user) {
          return res.status(401).json({
            success: false,
            message: info?.message || "Unauthorized",
          });
        }

        req.user = user;

        next();
      }
    )(req, res, next);
  };
};

module.exports = auth;