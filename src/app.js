const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const requestTimer = require("./middlewares/requestTimer");
const errorHandler = require("./middlewares/errorHandler");
const auth = require("./middlewares/auth");

const candidateRoutes = require("./routes/candidate");
const jobsRoutes = require("./routes/jobs");
const authRoutes = require("./routes/auth");

const app = express();

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 60,
  message: {
    status: 429,
    message: "demasiadas peticiones",
  },
});

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(limiter);
app.use(requestTimer);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/candidates", auth, candidateRoutes);
app.use("/api/v1/jobs", auth, jobsRoutes);

app.use(errorHandler);

module.exports = app;
