import type { Request, Response, NextFunction } from "express";

const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void => {

  const error = err instanceof Error ? err : new Error("Internal Server Error");

  const statusCode: number = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: error.message || "Internal Server Error",
  });
};

export default errorHandler;