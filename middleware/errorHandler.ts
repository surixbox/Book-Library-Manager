
import type { Request, Response, NextFunction } from "express";

const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void => {

    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    res.status(statusCode).json({ success: false, message: err.message || "Internal Server Error"});
};

export default errorHandler;
