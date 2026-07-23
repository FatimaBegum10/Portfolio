import mongoose from 'mongoose';

const SkillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, trim: true },
    level: { type: String, enum: ['beginner', 'intermediate', 'advanced', 'expert'], default: 'advanced' },
    order: { type: Number, default: 0 },
    icon: { type: String, trim: true },
    color: { type: String, trim: true }
  },
  { timestamps: true }
);

export default mongoose.model('Skill', SkillSchema);
