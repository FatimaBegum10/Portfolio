import mongoose from 'mongoose';

const TestimonialSchema = new mongoose.Schema(
  {
    author: { type: String, required: true, trim: true },
    role: { type: String, trim: true },
    company: { type: String, trim: true },
    quote: { type: String, required: true, trim: true },
    avatarAsset: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model('Testimonial', TestimonialSchema);
