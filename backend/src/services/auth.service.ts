import { db } from '../models/database';
import { User, UserRole } from '../types';
import { hashPassword, comparePassword } from '../utils/password';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { generateId } from '../utils/uuid';

export class AuthService {
  async register(email: string, password: string, name: string, role: UserRole = UserRole.LEARNER) {
    const existingUser = db.getUserByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const hashedPassword = await hashPassword(password);
    const user: User = {
      id: generateId(),
      email,
      name,
      password: hashedPassword,
      role,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    db.createUser(user);

    const accessToken = generateAccessToken({
      userId: user.id,
      email: user.email,
      role: user.role
    });

    const refreshToken = generateRefreshToken({
      userId: user.id,
      email: user.email,
      role: user.role
    });

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);
    db.storeRefreshToken(refreshToken, user.id, expiresAt);

    return {
      user: this.sanitizeUser(user),
      accessToken,
      refreshToken
    };
  }

  async login(email: string, password: string) {
    const user = db.getUserByEmail(email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isValidPassword = await comparePassword(password, user.password);
    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    const accessToken = generateAccessToken({
      userId: user.id,
      email: user.email,
      role: user.role
    });

    const refreshToken = generateRefreshToken({
      userId: user.id,
      email: user.email,
      role: user.role
    });

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);
    db.storeRefreshToken(refreshToken, user.id, expiresAt);

    return {
      user: this.sanitizeUser(user),
      accessToken,
      refreshToken
    };
  }

  async refresh(refreshToken: string) {
    const storedToken = db.getRefreshToken(refreshToken);
    if (!storedToken) {
      throw new Error('Invalid refresh token');
    }

    if (storedToken.expiresAt < new Date()) {
      db.deleteRefreshToken(refreshToken);
      throw new Error('Refresh token expired');
    }

    const decoded = verifyRefreshToken(refreshToken);
    const user = db.getUserById(decoded.userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    const newAccessToken = generateAccessToken({
      userId: user.id,
      email: user.email,
      role: user.role
    });

    return {
      accessToken: newAccessToken
    };
  }

  async logout(refreshToken: string) {
    db.deleteRefreshToken(refreshToken);
    return { message: 'Logged out successfully' };
  }

  private sanitizeUser(user: User) {
    const { password, ...sanitized } = user;
    return sanitized;
  }
}

export const authService = new AuthService();
