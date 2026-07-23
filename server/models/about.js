import mongoose from 'mongoose';

const AboutSchema = new mongoose.Schema(
  {
    heroTitle: { type: String, trim: true },
    heroSubtitle: { type: String, trim: true },
    summary: { type: String, trim: true },
    highlights: [{ type: String, trim: true }],
    contactCallout: { type: String, trim: true },
    socialLinks: [{ label: String, url: String }],
    metadata: {
      seoTitle: { type: String, trim: true },
      seoDescription: { type: String, trim: true }
    }
  },
  { timestamps: true }
);

export default mongoose.model('About', AboutSchema);
