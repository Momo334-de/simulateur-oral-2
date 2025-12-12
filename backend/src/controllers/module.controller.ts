import { Response } from 'express';
import { AuthRequest, UserRole } from '../types';
import { moduleService } from '../services/module.service';
import { sendSuccess, sendError, sendPaginated } from '../utils/response';

export class ModuleController {
  async getModules(req: AuthRequest, res: Response) {
    try {
      const { page, limit } = req.query as any;
      const isAdmin = req.user?.role === UserRole.ADMIN;
      const { modules, total } = moduleService.getModules(isAdmin, page, limit);
      sendPaginated(res, modules, page, limit, total);
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async getModuleById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const isAdmin = req.user?.role === UserRole.ADMIN;
      const module = moduleService.getModuleById(id, isAdmin);
      sendSuccess(res, module);
    } catch (error: any) {
      sendError(res, error.message, 404);
    }
  }

  async createModule(req: AuthRequest, res: Response) {
    try {
      const module = moduleService.createModule(req.body);
      sendSuccess(res, module, 'Module created successfully', 201);
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async updateModule(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const module = moduleService.updateModule(id, req.body);
      sendSuccess(res, module, 'Module updated successfully');
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }

  async deleteModule(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const result = moduleService.deleteModule(id);
      sendSuccess(res, result, 'Module deleted successfully');
    } catch (error: any) {
      sendError(res, error.message, 400);
    }
  }
}

export const moduleController = new ModuleController();
