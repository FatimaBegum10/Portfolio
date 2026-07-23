import express from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { aboutValidation } from '../../validators/aboutValidator.js';
import * as aboutController from '../../controllers/aboutController.js';

const router = express.Router();

router.get('/', asyncHandler(aboutController.getAbout));
router.put('/', validateRequest(aboutValidation.update), asyncHandler(aboutController.updateAbout));

export default router;
