import mongoose from 'mongoose';

const ExperienceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    location: { type: String, trim: true },
    type: { type: String, enum: ['full-time', 'contract', 'freelance', 'internship', 'personal'], default: 'full-time' },
    startDate: { type: String, trim: true },
    endDate: { type: String, trim: true, default: 'Present' },
    summary: { type: String, trim: true },
    bullets: [{ type: String, trim: true }],
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model('Experience', ExperienceSchema);
