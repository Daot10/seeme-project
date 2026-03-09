const mongoose = require("mongoose");

const connectBD = async () => {
  try {
    mongoose.set("strictQuery", false);
    mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");
  } catch (err) {
    console.log(err);
    process.exit();
  }
};

module.exports = connectBD;
