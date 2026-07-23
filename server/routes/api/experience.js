import express from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { experienceValidation } from '../../validators/experienceValidator.js';
import * as experienceController from '../../controllers/experienceController.js';

const router = express.Router();

router.get('/', asyncHandler(experienceController.getExperience));
router.get('/:id', validateRequest(experienceValidation.getOne), asyncHandler(experienceController.getExperienceItem));
router.post('/', validateRequest(experienceValidation.create), asyncHandler(experienceController.createExperienceItem));
router.put('/:id', validateRequest(experienceValidation.update), asyncHandler(experienceController.updateExperienceItem));
router.delete('/:id', validateRequest(experienceValidation.delete), asyncHandler(experienceController.deleteExperienceItem));

export default router;
