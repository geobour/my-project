require("dotenv").config({ quiet: true });
const express = require("express");
const cors = require("cors");

const sequelize = require("./config/database");
const adRoutes = require("./routes/adRoutes");
const autoCompleteRoutes = require("./routes/autoCompleteRoutes");
const logger = require("./middlewares/logger");
const requestLogger = require("./middlewares/requestLogger");

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.use("/api/ads", adRoutes);
app.use("/api/autocomplete", autoCompleteRoutes);

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  logger.error({
    message: err.message,
    statusCode,
    method: req.method,
    path: req.originalUrl,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;

sequelize
  .sync()
  .then(() => {
    logger.info("Database synced!");
    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    logger.error("Database connection failed", err);
  });
