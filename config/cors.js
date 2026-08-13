const cors = require("cors");
const config = require("./config");

const corsOptions = {
  origin: config.frontend.url,
  credentials: true,
};

module.exports = cors(corsOptions);