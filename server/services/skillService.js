import Skill from '../models/skill.js';

export const listSkills = async () => Skill.find({}).sort({ order: 1, name: 1 });
export const getSkillById = async (id) => Skill.findById(id);
export const createSkill = async (payload) => Skill.create(payload);
export const updateSkill = async (id, payload) => Skill.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
export const deleteSkill = async (id) => Skill.findByIdAndDelete(id);
