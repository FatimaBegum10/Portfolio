import mongoose from 'mongoose';

const AssetSchema = new mongoose.Schema(
  {
    filename: { type: String, required: true, trim: true },
    mimeType: { type: String, required: true, trim: true },
    size: { type: Number, required: true },
    width: Number,
    height: Number,
    blurDataUrl: String,
    buffer: { type: Buffer, required: true }
  },
  { timestamps: true }
);

export default mongoose.model('Asset', AssetSchema);
