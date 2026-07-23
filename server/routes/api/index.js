import express from 'express';
import projectsRouter from './projects.js';
import skillsRouter from './skills.js';
import experienceRouter from './experience.js';
import testimonialsRouter from './testimonials.js';
import aboutRouter from './about.js';
import contactRouter from './contact.js';

const router = express.Router();

router.use('/projects', projectsRouter);
router.use('/skills', skillsRouter);
router.use('/experience', experienceRouter);
router.use('/testimonials', testimonialsRouter);
router.use('/about', aboutRouter);
router.use('/contact', contactRouter);

export default router;
