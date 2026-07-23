import sharp from 'sharp';
import Asset from '../models/asset.js';
import { imageMimeTypes } from '../utils/mime.js';

const resizeImageBuffer = async (buffer, width) => sharp(buffer).resize({ width, fit: 'inside' }).png({ quality: 80 }).toBuffer();

export const createAssetFromBuffer = async ({ buffer, originalname, mimetype, size }) => {
  if (!imageMimeTypes.includes(mimetype)) {
    throw new Error('Unsupported asset type');
  }

  const optimized = await resizeImageBuffer(buffer, 1600);
  const metadata = await sharp(optimized).metadata();
  const blurDataUrl = await sharp(optimized).resize(16).blur().toBuffer().then((data) => `data:image/png;base64,${data.toString('base64')}`);

  const asset = await Asset.create({
    filename: originalname,
    mimeType: mimetype,
    size: optimized.length,
    width: metadata.width,
    height: metadata.height,
    blurDataUrl,
    buffer: optimized
  });

  return asset;
};

export const findAssetById = async (id) => Asset.findById(id);
