import Project from '../models/project.js';
import { createAssetFromBuffer } from './assetService.js';

export const listProjects = async (filters = {}) => {
  const query = { ...filters };
  return Project.find(query).sort({ featured: -1, createdAt: -1 });
};

export const getProjectById = async (id) => Project.findById(id).populate(['coverAsset', 'galleryAssets']);

export const createProject = async (payload) => {
  const project = await Project.create(payload);
  return project;
};

export const updateProject = async (id, payload) => Project.findByIdAndUpdate(id, payload, { new: true, runValidators: true });

export const deleteProject = async (id) => Project.findByIdAndDelete(id);

export const attachProjectAsset = async (projectId, file) => {
  const asset = await createAssetFromBuffer(file);
  const project = await updateProject(projectId, { $push: { galleryAssets: asset._id } });
  return { asset, project };
};
