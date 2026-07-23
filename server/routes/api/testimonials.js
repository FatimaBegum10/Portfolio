import express from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { testimonialValidation } from '../../validators/testimonialValidator.js';
import * as testimonialsController from '../../controllers/testimonialsController.js';

const router = express.Router();

router.get('/', asyncHandler(testimonialsController.getTestimonials));
router.get('/:id', validateRequest(testimonialValidation.getOne), asyncHandler(testimonialsController.getTestimonial));
router.post('/', validateRequest(testimonialValidation.create), asyncHandler(testimonialsController.createTestimonial));
router.put('/:id', validateRequest(testimonialValidation.update), asyncHandler(testimonialsController.updateTestimonial));
router.delete('/:id', validateRequest(testimonialValidation.delete), asyncHandler(testimonialsController.deleteTestimonial));

export default router;
