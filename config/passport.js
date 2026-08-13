const {
  Strategy: JwtStrategy,
  ExtractJwt,
} = require("passport-jwt");
const passport = require("passport");
const config = require("./config");
const TokenType = require("../modules/token/token.types");
const User = require("../modules/user/user.model");

const jwtOptions = {
  secretOrKey: config.jwt.access.secret,
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
};

const jwtVerify = async (payload, done) => {
  try {
    if (payload.type !== TokenType.ACCESS) {
      throw new Error("Invalid token type");
    }

    const user = await User.findById(payload.sub);

    if (!user) {
      return done(null, false);
    }

    done(null, user);
  } catch (error) {
    done(error, false);
  }
};

const jwtStrategy = new JwtStrategy(
  jwtOptions,
  jwtVerify
);
passport.use("jwt", jwtStrategy);
module.exports = {
  jwtStrategy,
};