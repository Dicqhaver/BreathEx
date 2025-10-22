const mongoose = require("mongoose");
//db connection completed
const DBconnections = async () => {
  try {
    mongoose
      .connect(
        "mongodb+srv://Dicqhaver:030055754433@bread57l.5mciuth.mongodb.net/?retryWrites=true&w=majority",
      )
      .then(() => {
        // console.log(process.env.FRONTEND_URL);
        console.log("Connected to MongoDB");
      });
  } catch (error) {
    console.log(error);
  }
};
module.exports = {
  DBconnections,
};
