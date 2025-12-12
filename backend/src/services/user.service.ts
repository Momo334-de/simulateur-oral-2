import { db } from '../models/database';
import { Notification } from '../types';
import { calculateProgressStats } from '../utils/progress';
import { generateId } from '../utils/uuid';

export class UserService {
  getProfile(userId: string) {
    const user = db.getUserById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const { password, ...sanitized } = user;
    return sanitized;
  }

  async updateProfile(userId: string, updates: { name?: string; email?: string }) {
    const user = db.getUserById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    if (updates.email && updates.email !== user.email) {
      const existingUser = db.getUserByEmail(updates.email);
      if (existingUser) {
        throw new Error('Email already in use');
      }
    }

    const updated = db.updateUser(userId, updates);
    if (!updated) {
      throw new Error('Failed to update user');
    }

    const { password, ...sanitized } = updated;
    return sanitized;
  }

  getProgressStats(userId: string) {
    return calculateProgressStats(userId);
  }

  getNotifications(userId: string) {
    return db.getNotificationsByUserId(userId);
  }

  markNotificationAsRead(userId: string, notificationId: string) {
    const notification = db.getNotificationsByUserId(userId).find(n => n.id === notificationId);
    if (!notification) {
      throw new Error('Notification not found');
    }

    return db.updateNotification(notificationId, { isRead: true });
  }

  createNotification(userId: string, title: string, message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') {
    const notification: Notification = {
      id: generateId(),
      userId,
      title,
      message,
      type,
      isRead: false,
      createdAt: new Date()
    };

    return db.createNotification(notification);
  }
}

export const userService = new UserService();
