import { type ErrorRequestHandler, type Response } from "express";

interface AppError extends Error {
  statusCode?: number;
}

const errorHandling: ErrorRequestHandler = (
  err: AppError,
  _req,
  res: Response,
  next,
) => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode ?? 500;
  const message =
    statusCode === 500 ? "Internal Server Error" : err.message;

  if (statusCode === 500) {
    console.error("Unhandled error:", err);
  }

  res.status(statusCode).json({ status: statusCode, message, data: null });
};

export default errorHandling;
