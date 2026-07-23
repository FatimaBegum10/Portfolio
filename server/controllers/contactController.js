import { successResponse } from '../utils/response.js';
import { deliverContactMessage } from '../services/messageService.js';
import { imageMimeTypes } from '../utils/mime.js';

export const sendContactMessage = async (req, res) => {
  const payload = {
    ...req.validated.body,
    attachment: req.file
      ? {
          filename: req.file.originalname,
          contentType: req.file.mimetype,
          data: req.file.buffer,
          size: req.file.size
        }
      : undefined
  };

  if (req.file && !imageMimeTypes.includes(req.file.mimetype)) {
    return res.status(400).json({ status: 'fail', message: 'Attachment must be an image' });
  }

  const message = await deliverContactMessage(payload);
  return successResponse(res, message, 'Message sent', 201);
};
