const { AppError } = require("../utils/errors");

const notFound = (req, res) => {
  res.status(404).json({ message: "Route not found" });
};

const errorHandler = (error, req, res, next) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({ message: error.message });
  }
  // eslint-disable-next-line no-console
  console.error(error);
  return res.status(500).json({ message: "Internal server error" });
};

module.exports = { notFound, errorHandler };
