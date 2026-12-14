export function notFoundHandler(req, res) {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, req, res, next) {
  if (err.code === 11000) {
    return res.status(409).json({ message: "Room number already exists" });
  }

  if (err.name === "ValidationError") {
    const firstMessage = Object.values(err.errors)
      .map((item) => item.message)
      .join(", ");
    return res.status(400).json({ message: firstMessage || "Invalid room data" });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid room ID format" });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    message: err.message || "Internal server error",
  });
}
