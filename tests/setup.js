const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
const connectDB = require("../config/mongoose");
const config = require("../config/config");
beforeAll(async () => {
  console.log("TEST DB URI:", config.database.mongo.uri);

  await connectDB();

  console.log("MONGOOSE STATE:", mongoose.connection.readyState);
});

afterAll(async () => {
  await mongoose.connection.close();
});