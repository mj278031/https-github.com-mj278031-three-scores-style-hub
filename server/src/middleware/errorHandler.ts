import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error("Error:", err);

  // Validation errors
  if (err.name === "ValidationError") {
    res.status(400).json({ error: err.message });
    return;
  }

  // MongoDB duplicate key error
  if (err.name === "MongoServerError" && (err as any).code === 11000) {
    res.status(400).json({ error: "Duplicate entry. This value already exists." });
    return;
  }

  // Default error
  res.status(500).json({
    error: process.env.NODE_ENV === "production" 
      ? "Internal server error" 
      : err.message,
  });
};
