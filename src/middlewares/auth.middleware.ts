import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt';
import { Role } from '@prisma/client';

export const authenticateToken = (req: Request, res: Response, next: NextFunction): void => {
  let token = req.cookies?.accessToken;

  // Fallback to Authorization Header if cookie is not present (retains API utility/compatibility)
  if (!token) {
    const authHeader = req.headers['authorization'];
    token = authHeader && authHeader.split(' ')[1];
  }

  if (!token) {
    res.status(401).json({
      status: 'error',
      message: 'Access token is missing or empty',
    });
    return;
  }

  try {
    const decoded = verifyAccessToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).json({
      status: 'error',
      message: 'Access token is invalid or expired',
    });
    return;
  }
};

export const roleCheck = (requiredRole: Role) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        status: 'error',
        message: 'Unauthorized: No user authentication context found',
      });
      return;
    }

    if (req.user.role !== requiredRole) {
      res.status(403).json({
        status: 'error',
        message: `Forbidden: Requires ${requiredRole} role`,
      });
      return;
    }

    next();
  };
};
