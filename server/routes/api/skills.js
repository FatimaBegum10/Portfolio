import express from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { skillValidation } from '../../validators/skillValidator.js';
import * as skillsController from '../../controllers/skillsController.js';

const router = express.Router();

router.get('/', asyncHandler(skillsController.getSkills));
router.get('/:id', validateRequest(skillValidation.getOne), asyncHandler(skillsController.getSkill));
router.post('/', validateRequest(skillValidation.create), asyncHandler(skillsController.createSkill));
router.put('/:id', validateRequest(skillValidation.update), asyncHandler(skillsController.updateSkill));
router.delete('/:id', validateRequest(skillValidation.delete), asyncHandler(skillsController.deleteSkill));

export default router;
