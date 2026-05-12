if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 3000;
console.log("PORT:", PORT);

const start = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server runing at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Error iniciando el server:", err.message);
    process.exit(1);
  }
};

start();
