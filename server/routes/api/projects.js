import express from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { projectValidation } from '../../validators/projectValidator.js';
import * as projectsController from '../../controllers/projectsController.js';

const router = express.Router();

router.get('/', asyncHandler(projectsController.getProjects));
router.get('/:id', validateRequest(projectValidation.getOne), asyncHandler(projectsController.getProject));
router.post('/', validateRequest(projectValidation.create), asyncHandler(projectsController.createProject));
router.put('/:id', validateRequest(projectValidation.update), asyncHandler(projectsController.updateProject));
router.delete('/:id', validateRequest(projectValidation.delete), asyncHandler(projectsController.deleteProject));

export default router;
