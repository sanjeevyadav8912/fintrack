export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
}
export function errorHandler(err, req, res, next) {
  const status = err.status || (err.name === "ValidationError" ? 400 : 500);
  res.status(status).json({ message: err.code === 11000 ? "A matching record already exists" : (err.message || "Server error") });
}
