import { successResponse } from '../utils/response.js';
import * as skillService from '../services/skillService.js';

export const getSkills = async (req, res) => {
  const skills = await skillService.listSkills();
  return successResponse(res, skills);
};

export const getSkill = async (req, res) => {
  const skill = await skillService.getSkillById(req.params.id);
  if (!skill) {
    return res.status(404).json({ status: 'fail', message: 'Skill not found' });
  }
  return successResponse(res, skill);
};

export const createSkill = async (req, res) => {
  const skill = await skillService.createSkill(req.validated.body);
  return successResponse(res, skill, 'Skill created', 201);
};

export const updateSkill = async (req, res) => {
  const skill = await skillService.updateSkill(req.params.id, req.validated.body);
  if (!skill) {
    return res.status(404).json({ status: 'fail', message: 'Skill not found' });
  }
  return successResponse(res, skill, 'Skill updated');
};

export const deleteSkill = async (req, res) => {
  const deleted = await skillService.deleteSkill(req.params.id);
  if (!deleted) {
    return res.status(404).json({ status: 'fail', message: 'Skill not found' });
  }
  return successResponse(res, null, 'Skill deleted', 204);
};
