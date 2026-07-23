import { successResponse } from '../utils/response.js';
import * as projectService from '../services/projectService.js';

export const getProjects = async (req, res) => {
  const projects = await projectService.listProjects();
  return successResponse(res, projects);
};

export const getProject = async (req, res) => {
  const project = await projectService.getProjectById(req.params.id);
  if (!project) {
    return res.status(404).json({ status: 'fail', message: 'Project not found' });
  }
  return successResponse(res, project);
};

export const createProject = async (req, res) => {
  const project = await projectService.createProject(req.validated.body);
  return successResponse(res, project, 'Project created', 201);
};

export const updateProject = async (req, res) => {
  const project = await projectService.updateProject(req.params.id, req.validated.body);
  if (!project) {
    return res.status(404).json({ status: 'fail', message: 'Project not found' });
  }
  return successResponse(res, project, 'Project updated');
};

export const deleteProject = async (req, res) => {
  const deleted = await projectService.deleteProject(req.params.id);
  if (!deleted) {
    return res.status(404).json({ status: 'fail', message: 'Project not found' });
  }
  return successResponse(res, null, 'Project deleted', 204);
};
