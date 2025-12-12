import { Router } from 'express';
import { moduleController } from '../controllers/module.controller';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { createModuleSchema, updateModuleSchema, paginationSchema } from '../utils/validation';
import { UserRole } from '../types';

const router = Router();

router.get('/', authenticate, (req, res) => {
  req.query.page = req.query.page || '1';
  req.query.limit = req.query.limit || '10';
  return moduleController.getModules(req, res);
});
router.get('/:id', authenticate, (req, res) => moduleController.getModuleById(req, res));

router.post('/', authenticate, authorize(UserRole.ADMIN), validate(createModuleSchema), (req, res) => 
  moduleController.createModule(req, res)
);
router.put('/:id', authenticate, authorize(UserRole.ADMIN), validate(updateModuleSchema), (req, res) => 
  moduleController.updateModule(req, res)
);
router.delete('/:id', authenticate, authorize(UserRole.ADMIN), (req, res) => 
  moduleController.deleteModule(req, res)
);

export default router;
