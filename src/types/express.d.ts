import { Role } from '@prisma/client';

export interface DecodedUser {
  id: string;
  email: string;
  role: Role;
}

declare global {
  namespace Express {
    interface Request {
      user?: DecodedUser;
    }
  }
}
