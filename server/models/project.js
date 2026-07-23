import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    summary: { type: String, trim: true },
    description: { type: String, trim: true },
    tags: [{ type: String, trim: true }],
    techStack: [{ type: String, trim: true }],
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'published' },
    link: { type: String, trim: true },
    source: { type: String, trim: true },
    featured: { type: Boolean, default: false },
    coverAsset: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset' },
    galleryAssets: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Asset' }],
    meta: {
      role: { type: String, trim: true },
      year: { type: String, trim: true }
    }
  },
  { timestamps: true }
);

export default mongoose.model('Project', ProjectSchema);
