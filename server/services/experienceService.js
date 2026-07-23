import Experience from '../models/experience.js';

export const listExperience = async () => Experience.find({}).sort({ order: 1, startDate: -1 });
export const getExperienceById = async (id) => Experience.findById(id);
export const createExperience = async (payload) => Experience.create(payload);
export const updateExperience = async (id, payload) => Experience.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
export const deleteExperience = async (id) => Experience.findByIdAndDelete(id);
