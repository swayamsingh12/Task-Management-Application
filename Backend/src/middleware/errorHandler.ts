import { Request, Response, NextFunction } from 'express';


export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500
  ) {
    super(message);
    this.name = 'AppError';
  }
}


export function errorHandler(
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (res.headersSent) {
    return;
  }

  let statusCode = 500;
  let message = err.message || 'Internal server error';

  if (err instanceof AppError) {
    statusCode = err.statusCode;
  } else if (err.name === 'PrismaClientKnownRequestError') {
    
    const code = (err as { code?: string }).code;
    if (code === 'P2002') {
      statusCode = 409;
      message = 'A record with this value already exists';
    }
  }

  res.status(statusCode).json({ error: message });
}

/**
 * 404 - no route matched. Must be after all routes, before error handler.
 */
export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
}
