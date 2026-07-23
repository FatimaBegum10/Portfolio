import { successResponse } from '../utils/response.js';
import * as experienceService from '../services/experienceService.js';

export const getExperience = async (req, res) => {
  const experience = await experienceService.listExperience();
  return successResponse(res, experience);
};

export const getExperienceItem = async (req, res) => {
  const experience = await experienceService.getExperienceById(req.params.id);
  if (!experience) {
    return res.status(404).json({ status: 'fail', message: 'Experience item not found' });
  }
  return successResponse(res, experience);
};

export const createExperienceItem = async (req, res) => {
  const experience = await experienceService.createExperience(req.validated.body);
  return successResponse(res, experience, 'Experience item created', 201);
};

export const updateExperienceItem = async (req, res) => {
  const experience = await experienceService.updateExperience(req.params.id, req.validated.body);
  if (!experience) {
    return res.status(404).json({ status: 'fail', message: 'Experience item not found' });
  }
  return successResponse(res, experience, 'Experience item updated');
};

export const deleteExperienceItem = async (req, res) => {
  const deleted = await experienceService.deleteExperience(req.params.id);
  if (!deleted) {
    return res.status(404).json({ status: 'fail', message: 'Experience item not found' });
  }
  return successResponse(res, null, 'Experience item deleted', 204);
};
