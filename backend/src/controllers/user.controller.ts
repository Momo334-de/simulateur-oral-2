import { Response } from 'express';
import { AuthRequest } from '../types';
import { userService } from '../services/user.service';
import { sendSuccess, sendError } from '../utils/response';

export class UserController {
  async getProfile(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.userId;
      const profile = userService.getProfile(userId);
      sendSuccess(res, profile);
    } catch (error: any) {
      sendError(res, error.message, 404);
    }
  }

  async updateProfile(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.userId;
      const updates = req.body;
      const profile = await userService.updateProfile(userId, updates);
      sendSuccess(res, profile, 'Profile updated successfully');
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async getProgressStats(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.userId;
      const stats = userService.getProgressStats(userId);
      sendSuccess(res, stats);
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async getNotifications(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.userId;
      const notifications = userService.getNotifications(userId);
      sendSuccess(res, notifications);
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async markNotificationAsRead(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.userId;
      const { id } = req.params;
      const notification = userService.markNotificationAsRead(userId, id);
      sendSuccess(res, notification, 'Notification marked as read');
    } catch (error: any) {
      sendError(res, error.message, 404);
    }
  }
}

export const userController = new UserController();
