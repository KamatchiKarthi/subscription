const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    console.log("mongoDB Connected successfully");
  } catch (error) {
    console.log(error);
    console.log("======>", process.env.MONGODB_URL);

    process.exit(1);
  }
};

module.exports = connectDB;
