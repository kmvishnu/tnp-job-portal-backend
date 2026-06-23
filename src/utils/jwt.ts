import jwt from 'jsonwebtoken';
import { DecodedUser } from '../types/express';

const JWT_SECRET = process.env.JWT_SECRET || 'default_access_secret';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'default_refresh_secret';

export const generateAccessToken = (user: DecodedUser): string => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '15m' }
  );
};

export const generateRefreshToken = (user: DecodedUser): string => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  );
};

export const verifyAccessToken = (token: string): DecodedUser => {
  return jwt.verify(token, JWT_SECRET) as DecodedUser;
};

export const verifyRefreshToken = (token: string): DecodedUser => {
  return jwt.verify(token, JWT_REFRESH_SECRET) as DecodedUser;
};
