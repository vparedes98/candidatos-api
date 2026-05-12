const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_DB_URI;

  if (!uri) {
    throw new Error("MONGO_DB_URI no esta definido en el .env");
  }

  await mongoose.connect(uri);
  console.log("MongoDB conectado");
};

module.exports = connectDB;
