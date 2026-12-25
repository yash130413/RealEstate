import crypto from 'node:crypto';
import type { UserRole } from '@krato/shared';
import { badRequest, conflict, forbidden, unauthorized } from '../../errors/HttpError';
import { signJwt } from '../../lib/jwt';
import { hashPassword, verifyPassword } from '../../lib/password';
import { toPublicUser, type User } from '../../models/user';
import { userRepository } from '../../repositories/userRepository';

const ROLES: UserRole[] = ['builder', 'broker', 'investor'];

const isRole = (value: string | undefined): value is UserRole =>
  !!value && ROLES.includes(value as UserRole);

const sessionFor = (user: User) => ({
  user,
  token: signJwt({ sub: user.id, email: user.email, role: user.role }),
});

export const authService = {
  async signup(input: { email?: string; password?: string; role?: string }) {
    const email = (input.email || '').trim().toLowerCase();
    const password = input.password || '';
    if (!email || !password || !isRole(input.role)) {
      throw badRequest('Valid email, password, and role are required.');
    }
    if (password.length < 8) {
      throw badRequest('Password must be at least 8 characters.');
    }
    if (await userRepository.emailExists(email)) {
      throw conflict('An account with this email already exists.');
    }

    const user: User = {
      id: crypto.randomUUID(),
      name: email.split('@')[0],
      email,
      role: input.role,
    };
    await userRepository.create({ ...user, passwordHash: hashPassword(password) });
    return sessionFor(user);
  },

  async login(input: { email?: string; password?: string; role?: string }) {
    const email = (input.email || '').trim().toLowerCase();
    if (!email || !input.password) {
      throw badRequest('Email and password are required.');
    }
    if (input.role && !isRole(input.role)) {
      throw badRequest('Role must be builder, broker, or investor.');
    }

    const account = await userRepository.findByEmail(email);
    if (!account || !verifyPassword(input.password, account.passwordHash)) {
      throw unauthorized('Invalid email or password.');
    }
    if (input.role && input.role !== account.role) {
      throw forbidden(`This account is registered as a ${account.role}. Sign in with that role.`);
    }

    return sessionFor(toPublicUser(account));
  },

  async currentUser(userId: string): Promise<User> {
    const user = await userRepository.findById(userId);
    if (!user) throw unauthorized('User not found.');
    return user;
  },
};
