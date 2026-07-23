import { successResponse } from '../utils/response.js';
import * as testimonialService from '../services/testimonialService.js';

export const getTestimonials = async (req, res) => {
  const testimonials = await testimonialService.listTestimonials();
  return successResponse(res, testimonials);
};

export const getTestimonial = async (req, res) => {
  const testimonial = await testimonialService.getTestimonialById(req.params.id);
  if (!testimonial) {
    return res.status(404).json({ status: 'fail', message: 'Testimonial not found' });
  }
  return successResponse(res, testimonial);
};

export const createTestimonial = async (req, res) => {
  const testimonial = await testimonialService.createTestimonial(req.validated.body);
  return successResponse(res, testimonial, 'Testimonial created', 201);
};

export const updateTestimonial = async (req, res) => {
  const testimonial = await testimonialService.updateTestimonial(req.params.id, req.validated.body);
  if (!testimonial) {
    return res.status(404).json({ status: 'fail', message: 'Testimonial not found' });
  }
  return successResponse(res, testimonial, 'Testimonial updated');
};

export const deleteTestimonial = async (req, res) => {
  const deleted = await testimonialService.deleteTestimonial(req.params.id);
  if (!deleted) {
    return res.status(404).json({ status: 'fail', message: 'Testimonial not found' });
  }
  return successResponse(res, null, 'Testimonial deleted', 204);
};
