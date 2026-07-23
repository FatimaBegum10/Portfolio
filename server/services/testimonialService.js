import Testimonial from '../models/testimonial.js';

export const listTestimonials = async () => Testimonial.find({}).sort({ order: 1, featured: -1 });
export const getTestimonialById = async (id) => Testimonial.findById(id);
export const createTestimonial = async (payload) => Testimonial.create(payload);
export const updateTestimonial = async (id, payload) => Testimonial.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
export const deleteTestimonial = async (id) => Testimonial.findByIdAndDelete(id);
