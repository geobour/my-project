const logger = require("../middlewares/logger");

const requestLogger = (req, res, next) => {
  const logData = {
    method: req.method,
    url: req.originalUrl,
  };

  logger.info(logData);
  next();
};

module.exports = requestLogger;
