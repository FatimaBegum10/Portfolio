import { successResponse } from '../utils/response.js';
import * as aboutService from '../services/aboutService.js';

export const getAbout = async (req, res) => {
  const about = await aboutService.getAboutContent();
  return successResponse(res, about);
};

export const updateAbout = async (req, res) => {
  const about = await aboutService.updateAboutContent(req.validated.body);
  return successResponse(res, about, 'About content updated');
};
