import About from '../models/about.js';

export const getAboutContent = async () => About.findOne({}).lean();
export const updateAboutContent = async (payload) => {
  const existing = await About.findOne({});
  if (!existing) {
    return About.create(payload);
  }
  return About.findByIdAndUpdate(existing._id, payload, { new: true, runValidators: true });
};
