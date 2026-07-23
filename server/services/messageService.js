import Message from '../models/message.js';
import { sendEmail } from './mailerService.js';

export const createMessage = async (payload) => Message.create(payload);

export const deliverContactMessage = async (payload) => {
  const message = await createMessage(payload);
  await sendEmail({
    to: process.env.EMAIL_USER,
    subject: `New portfolio contact: ${payload.subject}`,
    html: `<p><strong>${payload.name}</strong> (${payload.email}) sent a message.</p><p>${payload.message}</p>`,
    attachments: payload.attachment ? [{
      filename: payload.attachment.filename,
      content: payload.attachment.data,
      contentType: payload.attachment.contentType
    }] : []
  });
  return message;
};
