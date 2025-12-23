import { Request, Response, NextFunction } from "express";

export const errorMiddleware = (
  err: Error & { status?: number },
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err);

  res.status(err.status || 500).json({
    status: "error",
    message: err.message || "Error interno del servidor"
  });
};
