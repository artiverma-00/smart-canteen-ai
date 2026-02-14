import { errorResponse } from "../utils/responseFormatter.js";

export function errorHandler(error, _req, res, _next) {
  const statusCode = error?.statusCode || 500;
  return res.status(statusCode).json(
    errorResponse(
      error?.message || "Internal server error",
      process.env.NODE_ENV === "production" ? undefined : error?.stack
    )
  );
}
