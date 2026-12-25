import type { UserRole } from '@krato/shared';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface AuthUser extends User {
  passwordHash: string;
}

export const toPublicUser = (user: AuthUser): User => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});
