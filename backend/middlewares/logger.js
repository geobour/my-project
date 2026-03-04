const { createLogger, format, transports } = require("winston");

const logger = createLogger({
  level: "info",
  format: format.combine(format.timestamp(), format.errors({ stack: true })),
  transports: [
    new transports.Console({
      format: format.combine(
        format.colorize(),
        format.printf(({ level, message, timestamp }) => {
          const msg =
            typeof message === "object"
              ? Object.entries(message)
                  .filter(([k]) => k !== "query")
                  .map(([k, v]) => `${k}=${JSON.stringify(v)}`)
                  .join(" ")
              : message;
          return `${timestamp} [${level}]: ${msg}`;
        }),
      ),
    }),
    new transports.File({ filename: "logs/error.log", level: "error" }),
    new transports.File({ filename: "logs/combined.log" }),
  ],
});

module.exports = logger;
