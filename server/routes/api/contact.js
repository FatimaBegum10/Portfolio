import express from 'express';
import multer from 'multer';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { contactValidation } from '../../validators/contactValidator.js';
import * as contactController from '../../controllers/contactController.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 3 * 1024 * 1024 } });

router.post('/', upload.single('attachment'), validateRequest(contactValidation.send), asyncHandler(contactController.sendContactMessage));

export default router;
