import { db } from '../models/database';
import { Module } from '../types';
import { generateId } from '../utils/uuid';

export class ModuleService {
  getModules(isAdmin: boolean, page: number, limit: number) {
    const allModules = db.getAllModules(!isAdmin);
    const total = allModules.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const modules = allModules
      .sort((a, b) => a.order - b.order)
      .slice(start, end);

    return { modules, total };
  }

  getModuleById(id: string, isAdmin: boolean) {
    const module = db.getModuleById(id);
    if (!module) {
      throw new Error('Module not found');
    }

    if (!isAdmin && !module.isPublished) {
      throw new Error('Module not available');
    }

    const lessons = db.getLessonsByModuleId(id, !isAdmin);
    return { ...module, lessons: lessons.sort((a, b) => a.order - b.order) };
  }

  createModule(data: Omit<Module, 'id' | 'createdAt' | 'updatedAt'>) {
    const module: Module = {
      id: generateId(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    return db.createModule(module);
  }

  updateModule(id: string, updates: Partial<Module>) {
    const module = db.updateModule(id, updates);
    if (!module) {
      throw new Error('Module not found');
    }
    return module;
  }

  deleteModule(id: string) {
    const lessons = db.getLessonsByModuleId(id);
    if (lessons.length > 0) {
      throw new Error('Cannot delete module with existing lessons');
    }

    const deleted = db.deleteModule(id);
    if (!deleted) {
      throw new Error('Module not found');
    }

    return { message: 'Module deleted successfully' };
  }
}

export const moduleService = new ModuleService();
